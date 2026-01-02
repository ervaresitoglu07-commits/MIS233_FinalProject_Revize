import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { SimplePanel } from './components/SimplePanel';

export const plugin = new PanelPlugin<SimpleOptions>(SimplePanel).setPanelOptions((builder) => {
  return builder
    .addTextInput({
      path: 'text',
      name: 'Alt Metin',
      description: 'Panelin altında görünecek metin',
      defaultValue: 'MIS233 Final Projesi',
    })
    .addColorPicker({
      path: 'circleColor',
      name: 'Daire Rengi',
      defaultValue: 'blue',
    })
    .addTextInput({
      path: 'apiId',
      name: 'REST API Veri ID',
      description: 'Çekilecek verinin ID numarasını girin (Örn: 1-100)',
      defaultValue: '1',
    })
    .addBooleanSwitch({
      path: 'showBorder',
      name: 'Kenarlık Göster',
      defaultValue: false,
    })
    .addBooleanSwitch({
      path: 'showAIAnalysis',
      name: 'AI Veri Analizini Göster',
      defaultValue: false,
    })
    .addBooleanSwitch({
      path: 'showSeriesCount',
      name: 'Veri Bilgisini Göster',
      defaultValue: true,
    })
    .addRadio({
      path: 'seriesCountSize',
      defaultValue: 'sm',
      name: 'Yazı Boyutu',
      settings: {
        options: [
          { value: 'sm', label: 'Küçük' },
          { value: 'md', label: 'Orta' },
          { value: 'lg', label: 'Büyük' },
        ],
      },
    });
});