import { Component, EventEmitter, OnInit } from '@angular/core';
import { Topbar } from 'src/app/features/internal/components/topbar/topbar';
import { RouterOutlet, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { InternalRoutes } from './internal.routes';
import GamesService from '../../core/services/games.service';
import GameData from '../../core/models/gamedata.model';

@Component({
    selector: 'app-internal',
    imports: [Topbar, RouterOutlet, CardModule],
    templateUrl: './internal.html',
    styleUrl: './internal.css',
})
export class Internal implements OnInit {
    componentTitle: string = '';
    games: GameData[] = [];
    filter: string = '';

    constructor(
        public activatedRoute: ActivatedRoute,
        public gamesService: GamesService,
        public router: Router,
    ) {}

    ngOnInit() {
        this.setComponentTitle();
    }

    onUpdateRoute(): void {
        this.setComponentTitle();
    }

    setComponentTitle() {
        this.componentTitle = this.activatedRoute.firstChild?.snapshot.routeConfig?.title as string;
    }

    uploadCsvFile() {
        this.gamesService.getGameData().subscribe((data) => {
            this.games = [...data];
        });
    }

    routeToMainPage() {
        this.router.navigate([InternalRoutes[0].path]);
    }

    searchContent(searchTerm: string) {
        console.log('Searching for:', searchTerm);
        this.filter = searchTerm;
    }

    getFilteredGames(): GameData[] {
        const lowerSearchTerm = this.filter.toLowerCase();
        return this.games.filter((game) => game.name.toLowerCase().includes(lowerSearchTerm));
    }
}
