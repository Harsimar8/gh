import { RadarTemplate } from '../templates/RadarTemplate';

export const RADAR_DEFINITIONS: RadarTemplate[] = [

  new RadarTemplate(

    'long-range',

    'Long Range Radar',

    'icons/radar.jpg',

    50000,

    'Friendly',

    'Detects aircraft over very long distances.'

  ),

  new RadarTemplate(

    'medium-range',

    'Medium Range Radar',

    'icons/radar.jpg',

    25000,

    'Friendly',

    'General purpose surveillance radar.'

  ),

  new RadarTemplate(

    'short-range',

    'Short Range Radar',

    'icons/radar.jpg',

    10000,

    'Friendly',

    'Short range tactical radar.'

  )

];