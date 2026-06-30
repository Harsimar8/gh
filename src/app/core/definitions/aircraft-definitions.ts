import { AircraftTemplate } from '../templates/AircraftTemplate';

export const AIRCRAFT_DEFINITIONS: AircraftTemplate[] = [

  new AircraftTemplate(

    'fighter',

    'Fighter',

    'icons/aircraft.png',

    900,

    10000,

    0,

    'Friendly',

    'Air superiority fighter used for interception and combat.'

  ),

  new AircraftTemplate(

    'awacs',

    'AWACS',

    'icons/aircraft.png',

    750,

    12000,

    0,

    'Friendly',

    'Airborne early warning and command aircraft.'

  ),

  new AircraftTemplate(

    'transport',

    'Transport',

    'icons/aircraft.png',

    650,

    9000,

    0,

    'Friendly',

    'Military transport aircraft used for troops and cargo.'

  ),

  new AircraftTemplate(

    'bomber',

    'Bomber',

    'icons/aircraft.png',

    850,

    11000,

    0,

    'Friendly',

    'Long range strategic bomber.'

  )

];