import {
  AfterViewInit,
  Component,
  effect
} from '@angular/core';

import * as L from 'leaflet';
import { SelectionService } from '../../../services/selection.service';

import { SimulationService } from '../../../services/simulation.service';
import { EntityService } from '../../../services/entity.service';

import { Aircraft } from '../../../core/models/Aircraft';
import { Radar } from '../../../core/models/Radar';
import { Entity } from '../../../core/models/Entity';
import { Position } from '../../../core/models/Position';

import { IdGenerator } from '../../../core/utils/id-generator';

import { EditorTool } from '../../../core/enums/EditorTool';
import { EntityType } from '../../../core/enums/EntityType';

@Component({
  selector: 'app-leaflet-map',
  standalone: true,
  imports: [],
  templateUrl: './leaflet-map.html',
  styleUrl: './leaflet-map.css'
})
export class LeafletMap implements AfterViewInit {

  private map!: L.Map;

  private markers = L.layerGroup();

  private aircraftIcon = L.icon({
    iconUrl: 'icons/aircraft.png',
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });

  private radarIcon = L.icon({
    iconUrl: 'icons/radar.jpg',
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });

  constructor(
  public simulationService: SimulationService,
  private entityService: EntityService,
  private selectionService: SelectionService
) {

    effect(() => {

      // React whenever the entity list changes
      this.entityService.entities();

      // Map not ready yet
      if (!this.map) {
        return;
      }

      this.redrawEntities();

    });

  }

  ngAfterViewInit(): void {

    this.initializeMap();

    this.initializeTileLayer();

    this.markers.addTo(this.map);

    this.initializeClickHandler();

    // Draw entities already stored (refresh support)
    this.redrawEntities();

  }

  private initializeMap(): void {

    this.map = L.map('leaflet-map').setView(
      [20.5937, 78.9629],
      5
    );

  }

  private initializeTileLayer(): void {

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '© OpenStreetMap'
      }
    ).addTo(this.map);

  }

  private initializeClickHandler(): void {

    this.map.on('click', (event: L.LeafletMouseEvent) => {

      switch (this.simulationService.currentTool()) {

        case EditorTool.Aircraft:
          this.placeAircraft(
            event.latlng.lat,
            event.latlng.lng
          );
          break;

        case EditorTool.Radar:
          this.placeRadar(
            event.latlng.lat,
            event.latlng.lng
          );
          break;

      }

    });

  }

   private placeAircraft(lat: number, lng: number): void {

  const template =
    this.selectionService.selectedAircraftTemplate();

  if (!template) {
    return;
  }

  const aircraft = new Aircraft(

    IdGenerator.generate(template.name),

    template.name,

    new Position(
      lat,
      lng,
      template.altitude
    ),

    template.speed,

    template.heading

  );

  this.entityService.addEntity(aircraft);

}

    private placeRadar(lat: number, lng: number): void {

  const template =
    this.selectionService.selectedRadarTemplate();

  if (!template) {
    return;
  }

  const radar = new Radar(

    IdGenerator.generate(template.name),

    template.name,

    new Position(
      lat,
      lng,
      0
    ),

    template.range

  );

  this.entityService.addEntity(radar);

}

  private redrawEntities(): void {

    this.markers.clearLayers();

    const entities = this.entityService.entities();

    for (const entity of entities) {

      this.drawEntity(entity);

    }

  }

  private drawEntity(entity: Entity): void {

    let icon = this.aircraftIcon;

    switch (entity.type) {

      case EntityType.Radar:
        icon = this.radarIcon;
        break;

      case EntityType.Aircraft:
      default:
        icon = this.aircraftIcon;
        break;

    }

    const marker = L.marker(
  [
    entity.position.latitude,
    entity.position.longitude
  ],
  {
    icon
  }
);

marker.bindPopup(entity.name);

marker.on('click', () => {

  this.selectionService.selectEntity(entity);

});

marker.addTo(this.markers);

    if (entity.type === EntityType.Radar) {

      this.drawRadarRange(entity as Radar);

    }

  }

  private drawRadarRange(radar: Radar): void {

    L.circle(
      [
        radar.position.latitude,
        radar.position.longitude
      ],
      {
        radius: radar.range,
        color: 'red',
        weight: 2,
        fillOpacity: 0.1
      }
    ).addTo(this.markers);

  }

}