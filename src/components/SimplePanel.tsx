import React, { useState, useEffect } from 'react'; // React importu tek bir satırda birleştirildi
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css } from '@emotion/css';
import { useTheme2 } from '@grafana/ui';
import { PanelDataErrorView } from '@grafana/runtime';

interface Props extends PanelProps<SimpleOptions> {}

export const SimplePanel: React.FC<Props> = ({ options, data, width, height, fieldConfig, id }) => {
  const theme = useTheme2();
  const [apiData, setApiData] = useState<any>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${options.apiId || 1}`);
        if (!response.ok) {
          throw new Error('API bağlantısı başarısız!');
        }
        const json = await response.json();
        setApiData(json);
        setApiError(null);
      } catch (err) {
        setApiError('API hatası: Veri çekilemedi.'); 
      }
    };
    fetchData();
  }, [options.apiId]);

  const series = data.series[0];
  const lastValueField = series?.fields.find((f) => f.type === 'number');
  const lastValue = lastValueField ? lastValueField.values[lastValueField.values.length - 1] : undefined;
  
  const aiComment = lastValue > 80 ? "⚠️ Kritik Seviye" : lastValue < 20 ? "ℹ️ Düşük Kullanım" : "✅ Stabil";
  const getFontSize = (size: string) => {
    switch (size) {
      case 'sm': return '12px';
      case 'md': return '16px';
      case 'lg': return '20px';
      default: return '12px';
    }
  };

  if (data.series.length === 0) {
    return <PanelDataErrorView fieldConfig={fieldConfig} panelId={id} data={data} needsStringField />;
  }

  return (
    <div className={css`width: ${width}px; height: ${height}px; position: relative; overflow: auto;`}>
      <svg width={width} height={height / 2} viewBox={`-${width / 2} -${height / 4} ${width} ${height / 2}`}>
        <circle
          style={{ fill: options.circleColor || theme.colors.primary.main, transition: 'all 0.5s' }}
          r={lastValue ? Math.min(lastValue, height / 5) : 50} 
          strokeWidth={options.showBorder ? 3 : 0}
          stroke={theme.colors.text.primary}
        />
      </svg>
      {/* Veri Bilgisi Gösterimi */}
      {options.showSeriesCount && (
        <div style={{ fontSize: '12px', color: theme.colors.text.secondary, marginBottom: '5px' }}>
          Grafana Serisi: {data.series.length} | Son Değer: {lastValue ?? 'N/A'}
        </div>
      )}

      <div className={css`padding: 10px; font-size: 12px;`}>
      <div style={{ 
  fontWeight: 'bold', 
  fontSize: getFontSize(options.seriesCountSize) 
}}>Erva Reşitoğlu - 2023100039</div>
        
        {options.showAIAnalysis && <div style={{ color: theme.colors.warning.text }}>{aiComment}</div>}

        <div style={{ marginTop: '10px', borderTop: '1px solid gray' }}>
          <strong>API Sonucu:</strong>
          {apiError ? (
            <div style={{ color: 'red' }}>{apiError}</div>
          ) : (
            <table style={{ width: '100%', marginTop: '5px' }}>
              <thead>
                <tr><th>ID</th><th>Başlık</th></tr>
              </thead>
              <tbody>
                <tr><td>{apiData?.id}</td><td>{apiData?.title}</td></tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};