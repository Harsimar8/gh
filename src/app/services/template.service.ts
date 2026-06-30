import { Injectable, signal } from '@angular/core';

import { AIRCRAFT_DEFINITIONS } from '../core/definitions/aircraft-definitions';
import { RADAR_DEFINITIONS } from '../core/definitions/radar-definitions';

import { AircraftTemplate } from '../core/templates/AircraftTemplate';
import { RadarTemplate } from '../core/templates/RadarTemplate';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {

  aircraftTemplates = signal<AircraftTemplate[]>(
    AIRCRAFT_DEFINITIONS
  );

  radarTemplates = signal<RadarTemplate[]>(
    RADAR_DEFINITIONS
  );

}