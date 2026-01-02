type SeriesSize = 'sm' | 'md' | 'lg';

export interface SimpleOptions {
  text: string;
  showSeriesCount: boolean;
  seriesCountSize: SeriesSize;
  circleColor: string;
  showBorder: boolean;
  showAIAnalysis: boolean;
  apiId: string; 
}
