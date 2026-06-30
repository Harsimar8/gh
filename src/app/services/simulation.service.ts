import { Injectable, signal } from '@angular/core';

import { EditorTool } from '../core/enums/EditorTool';
import { ViewMode } from '../core/enums/ViewMode';

@Injectable({
  providedIn: 'root'
})
export class SimulationService {

  currentView = signal<ViewMode>(ViewMode.Leaflet);

  currentTool = signal<EditorTool>(EditorTool.Select);

  setTool(tool: EditorTool) {
    this.currentTool.set(tool);
  }

  setView(mode: ViewMode) {
    this.currentView.set(mode);
  }

}