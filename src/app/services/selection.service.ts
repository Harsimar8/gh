import { Injectable, signal } from '@angular/core';

import { AircraftTemplate } from '../core/templates/AircraftTemplate';
import { RadarTemplate } from '../core/templates/RadarTemplate';

import { Entity } from '../core/models/Entity';

@Injectable({
  providedIn: 'root'
})
export class SelectionService {

  selectedAircraftTemplate = signal<AircraftTemplate | null>(null);

  selectedRadarTemplate = signal<RadarTemplate | null>(null);

  selectedEntity = signal<Entity | null>(null);

  selectAircraft(template: AircraftTemplate) {

    this.selectedRadarTemplate.set(null);

    this.selectedAircraftTemplate.set(template);

  }

  selectRadar(template: RadarTemplate) {

    this.selectedAircraftTemplate.set(null);

    this.selectedRadarTemplate.set(template);

  }

  selectEntity(entity: Entity | null) {

    this.selectedEntity.set(entity);

  }

}