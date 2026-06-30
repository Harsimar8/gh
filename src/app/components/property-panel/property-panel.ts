import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SelectionService } from '../../services/selection.service';
import { EntityService } from '../../services/entity.service';

@Component({
  selector: 'app-property-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './property-panel.html',
  styleUrl: './property-panel.css'
})
export class PropertyPanel {

  constructor(
    public selectionService: SelectionService,
    private entityService: EntityService
  ) {}

  removeEntity() {
    const entity = this.selectionService.selectedEntity();
    if (entity) {
      this.entityService.removeEntity(entity.id);
      this.selectionService.selectEntity(null);
    }
  }

}