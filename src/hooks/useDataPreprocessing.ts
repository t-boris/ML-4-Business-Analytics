import { useMemo } from 'react';
import { DataRow, PreprocessingSteps, TaskType } from '../types';
import {
  reduceCardinality,
  oneHotEncode,
  standardizeColumns,
  TransformedRow,
} from '../utils/dataTransforms';

interface UseDataPreprocessingResult {
  processedData: TransformedRow[];
  headers: string[];
  rows: (string | number)[][];
}

export const useDataPreprocessing = (
  rawData: DataRow[],
  preprocessing: PreprocessingSteps,
  task: TaskType | null
): UseDataPreprocessingResult => {
  const processedData = useMemo(() => {
    let data: TransformedRow[] = JSON.parse(JSON.stringify(rawData));

    if (preprocessing.reduceCardinality) {
      data = reduceCardinality(
        data as unknown as Record<string, unknown>[],
        'parent_name',
        2
      ) as TransformedRow[];
    }

    if (preprocessing.oneHotEncode) {
      data = oneHotEncode(
        data as unknown as Record<string, unknown>[],
        'location'
      );
    }

    if (preprocessing.standardize) {
      data = standardizeColumns(data, ['cost', 'units_sold']);
    }

    return data;
  }, [rawData, preprocessing]);

  const headers = useMemo(() => {
    if (processedData.length === 0) return [];
    const allHeaders = Object.keys(processedData[0]);

    switch (task) {
      case TaskType.CLASSIFICATION:
        return allHeaders.filter((h) => h !== 'gross_profit');
      case TaskType.REGRESSION:
        return allHeaders.filter((h) => h !== 'margin_above_median');
      case TaskType.CLUSTERING:
        return allHeaders.filter(
          (h) =>
            !['gross_profit', 'margin_above_median', 'parent_name'].includes(h)
        );
      default:
        return allHeaders;
    }
  }, [processedData, task]);

  const rows = useMemo(() => {
    return processedData.map((row) =>
      headers.map((header) => row[header] as string | number)
    );
  }, [processedData, headers]);

  return { processedData, headers, rows };
};

export default useDataPreprocessing;
