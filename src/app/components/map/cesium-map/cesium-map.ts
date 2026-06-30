import {
  AfterViewInit,
  Component,
  OnDestroy,
  effect
} from '@angular/core';

import * as Cesium from 'cesium';

import { EntityService } from '../../../services/entity.service';
import { EntityType } from '../../../core/enums/EntityType';
import { Radar } from '../../../core/models/Radar';
import { Aircraft } from '../../../core/models/Aircraft';

import { SelectionService } from '../../../services/selection.service';
import { SimulationService } from '../../../services/simulation.service';

import { IdGenerator } from '../../../core/utils/id-generator';
import { Position } from '../../../core/models/Position';
import { EditorTool } from '../../../core/enums/EditorTool';

@Component({
  selector: 'app-cesium-map',
  standalone: true,
  templateUrl: './cesium-map.html',
  styleUrl: './cesium-map.css'
})
export class CesiumMapComponent implements AfterViewInit, OnDestroy {

  private viewer!: Cesium.Viewer;
  private clickHandler: Cesium.ScreenSpaceEventHandler | null = null;

  constructor(
    private entityService: EntityService,
    private selectionService: SelectionService,
    private simulationService: SimulationService
  ) {
    effect(() => {
      // React whenever the entity list changes
      this.entityService.entities();

      if (!this.viewer) {
        return;
      }

      this.redrawEntities();

    });
  }

  ngAfterViewInit(): void {

    // Replace with your own token if desired
    Cesium.Ion.defaultAccessToken =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIyNDZmY2UwNi0yZDc0LTRlMDYtODI5NC04MzBmMWM3NzdlNDciLCJpZCI6NDQyMjYxLCJzdWIiOiJIYXJzaW1hcjA4IiwiaXNzIjoiaHR0cHM6Ly9hcGkuY2VzaXVtLmNvbSIsImF1ZCI6IlVudGl0bGVkIiwiaWF0IjoxNzgyNzY2NDk4fQ.OxFO8YZ1QuoUOdpW0R-yAtg9K-UFsZA8MwfvFeYxLOI';

    this.viewer = new Cesium.Viewer('cesiumContainer', {

      terrain: Cesium.Terrain.fromWorldTerrain(),

      animation: false,
      timeline: false,
      geocoder: false,
      navigationHelpButton: false,
      homeButton: true,
      sceneModePicker: true,
      baseLayerPicker: true,

      infoBox: false,
      selectionIndicator: false

    });

    (window as any).viewer = this.viewer;

    const controller = this.viewer.scene.screenSpaceCameraController;

    controller.enableInputs = true;
    controller.enableZoom = true;
    controller.enableRotate = true;
    controller.enableTilt = true;
    controller.enableTranslate = true;
    controller.enableLook = true;

    this.viewer.camera.flyTo({

      destination: Cesium.Cartesian3.fromDegrees(

        78.9629,
        20.5937,
        3000000

      ),

      duration: 0

    });

    // Draw already existing entities
    this.redrawEntities();

    // Initialize click handler for placing/selecting entities
    this.initializeClickHandler();

    setTimeout(() => {

      this.viewer!.resize();
      this.viewer!.scene.requestRender();

    }, 200);

  }

  private initializeClickHandler(): void {
    this.clickHandler = new Cesium.ScreenSpaceEventHandler(
      this.viewer!.scene.canvas
    );

    // Left click for placing/selecting entities
    this.clickHandler.setInputAction((click: any) => {
      const picked = this.viewer!.scene.pick(click.position);

      if (!Cesium.defined(picked)) {
        // No entity picked - try to place new entity
        const cartesian = this.viewer!.scene.pickPosition(click.position);

        if (Cesium.defined(cartesian)) {
          const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
          const lon = Cesium.Math.toDegrees(cartographic.longitude);
          const lat = Cesium.Math.toDegrees(cartographic.latitude);

          this.placeEntity(lat, lon);
        }

        this.selectionService.selectEntity(null);
        return;
      }

      // Entity picked - select it
      const id = picked.id?.id;

      if (!id) return;

      const entity = this.entityService
        .entities()
        .find(e => e.id === id);

      if (entity) {
        this.selectionService.selectEntity(entity);
      }

    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  }

  private placeEntity(lat: number, lng: number): void {
    const currentTool = this.simulationService.currentTool();
    const selectedAircraft = this.selectionService.selectedAircraftTemplate();
    const selectedRadar = this.selectionService.selectedRadarTemplate();

    if (currentTool === EditorTool.Aircraft && selectedAircraft) {
      const aircraft = new Aircraft(
        IdGenerator.generate(selectedAircraft.name),
        selectedAircraft.name,
        new Position(lng, lat, selectedAircraft.altitude),
        selectedAircraft.speed,
        selectedAircraft.heading
      );
      this.entityService.addEntity(aircraft);
    } else if (currentTool === EditorTool.Radar && selectedRadar) {
      const radar = new Radar(
        IdGenerator.generate(selectedRadar.name),
        selectedRadar.name,
        new Position(lng, lat, 0),
        selectedRadar.range
      );
      this.entityService.addEntity(radar);
    }
  }

  private redrawEntities(): void {

    this.viewer.entities.removeAll();

    const entities = this.entityService.entities();

    for (const entity of entities) {

      switch (entity.type) {

        case EntityType.Aircraft:
          this.drawAircraft(entity);
          break;

        case EntityType.Radar:
          this.drawRadar(entity as Radar);
          break;

      }

    }

  }

  private drawAircraft(entity: any): void {

    this.viewer.entities.add({

      id: entity.id,

      name: entity.name,

      position: Cesium.Cartesian3.fromDegrees(

        entity.position.longitude,
        entity.position.latitude,
        entity.position.altitude

      ),

      billboard: {

        image: 'icons/aircraft.png',

        width: 40,

        height: 40,

        verticalOrigin: Cesium.VerticalOrigin.BOTTOM

      }

    });

  }

  private drawRadar(radar: Radar): void {

    this.viewer.entities.add({

      id: radar.id,

      name: radar.name,

      position: Cesium.Cartesian3.fromDegrees(

        radar.position.longitude,
        radar.position.latitude,
        0

      ),

      billboard: {

        image: 'icons/radar.jpg',

        width: 40,

        height: 40,

        verticalOrigin: Cesium.VerticalOrigin.BOTTOM

      },

      ellipse: {

        semiMajorAxis: radar.range,
        semiMinorAxis: radar.range,

        material: Cesium.Color.RED.withAlpha(0.25),

        outline: true,
        outlineColor: Cesium.Color.RED,

        height: 0

      }

    });

  }

  
  ngOnDestroy(): void {

    if (this.clickHandler) {
      this.clickHandler.destroy();
    }

    if (this.viewer && !this.viewer.isDestroyed()) {

      this.viewer.destroy();

    }

  }

}