import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TemplateService } from '../../services/template.service';
import { SelectionService } from '../../services/selection.service';
import { SimulationService } from '../../services/simulation.service';

import { AircraftTemplate } from '../../core/templates/AircraftTemplate';
import { RadarTemplate } from '../../core/templates/RadarTemplate';
import { EditorTool } from '../../core/enums/EditorTool';

@Component({
  selector: 'app-entity-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entity-list.html',
  styleUrl: './entity-list.css'
})
export class EntityList {

  hoveredAircraft: AircraftTemplate | null = null;

  hoveredRadar: RadarTemplate | null = null;

  EditorTool = EditorTool;

  constructor(

    public templateService: TemplateService,

    public selectionService: SelectionService,

    public simulationService: SimulationService
  ) {}

  selectAircraft(template: AircraftTemplate) {

    this.selectionService.selectAircraft(template);

  }

  selectRadar(template: RadarTemplate) {

    this.selectionService.selectRadar(template);

  }

}