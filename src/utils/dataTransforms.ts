import { DataRow } from '../types';
import { mean, standardDeviation, standardize } from './math';

export type TransformedRow = Record<string, string | number>;

/**
 * Reduce cardinality by grouping rare categories into 'Other'
 */
export const reduceCardinality = <T extends Record<string, unknown>>(
  data: T[],
  column: keyof T,
  threshold: number = 2
): T[] => {
  const categoryCounts = data.reduce((acc, row) => {
    const val = String(row[column]);
    acc[val] = (acc[val] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const rareCategories = Object.keys(categoryCounts).filter(
    (cat) => categoryCounts[cat] < threshold
  );

  return data.map((row) => {
    if (rareCategories.includes(String(row[column]))) {
      return { ...row, [column]: 'Other' };
    }
    return row;
  });
};

/**
 * One-hot encode a categorical column
 */
export const oneHotEncode = <T extends Record<string, unknown>>(
  data: T[],
  column: keyof T
): TransformedRow[] => {
  const uniqueValues = [...new Set(data.map((r) => String(r[column])))];

  return data.map((row) => {
    const newRow: TransformedRow = {};

    // Copy all properties except the column being encoded
    Object.keys(row).forEach((key) => {
      if (key !== column) {
        newRow[key] = row[key] as string | number;
      }
    });

    // Add one-hot encoded columns
    uniqueValues.forEach((val) => {
      const safeKey = `${String(column)}_${val.replace(/\s/g, '_')}`;
      newRow[safeKey] = row[column] === val ? 1 : 0;
    });

    return newRow;
  });
};

/**
 * Standardize numeric columns (z-score normalization)
 */
export const standardizeColumns = (
  data: TransformedRow[],
  columns: string[]
): TransformedRow[] => {
  const stats = columns.map((col) => {
    const values = data.map((r) => Number(r[col]));
    return {
      column: col,
      mean: mean(values),
      std: standardDeviation(values),
    };
  });

  return data.map((row) => {
    const newRow = { ...row };
    stats.forEach(({ column, mean: m, std }) => {
      if (typeof newRow[column] === 'number') {
        newRow[column] = standardize(Number(newRow[column]), m, std);
      }
    });
    return newRow;
  });
};

/**
 * Process data with all preprocessing steps
 */
export const processData = (
  rawData: DataRow[],
  options: {
    reduceCardinality: boolean;
    oneHotEncode: boolean;
    standardize: boolean;
  }
): TransformedRow[] => {
  let data: TransformedRow[] = JSON.parse(JSON.stringify(rawData));

  if (options.reduceCardinality) {
    data = reduceCardinality(data as unknown as Record<string, unknown>[], 'parent_name', 2) as TransformedRow[];
  }

  if (options.oneHotEncode) {
    data = oneHotEncode(data as unknown as Record<string, unknown>[], 'location');
  }

  if (options.standardize) {
    data = standardizeColumns(data, ['cost', 'units_sold']);
  }

  return data;
};
