import { Component } from '@angular/core';
import { TimelineModule } from 'primeng/timeline';
import GamecsvController from 'src/app/controllers/spreadsheet/gamecsv.controller';

@Component({
    selector: 'app-timeline',
    imports: [TimelineModule],
    templateUrl: './timeline.html',
    styleUrl: './timeline.css',
})
export class Timeline {
    events: any[] = [];
    constructor(private gameCsvController: GamecsvController) {
        this.events = [
            {
                date: '2023-01',
                title: 'Project Kickoff',
                description: 'Initial project kickoff meeting with all stakeholders.',
            },
            {
                date: '2022-12',
                title: 'First Milestone',
                description: 'Completion of the first major milestone in the project.',
            },
        ];
        debugger;
        this.gameCsvController.getCSVData();
    }
}
