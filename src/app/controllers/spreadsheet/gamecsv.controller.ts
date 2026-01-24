import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export default class GamecsvController {
    private url: string = `https://docs.google.com/spreadsheets/d/e/2PACX-1vTl4uSWIxpnW5t9IT7fKe0slxu_FAaEHAzHEPe0BwdH6TbCuIezjBwCMo2skbPabLJoDJnzOoqarJx2/pub?gid=618428972&single=true&output=csv`;
    constructor(private http: HttpClient) {}

    getCSVData() {
        debugger;
        this.http.get(this.url, { responseType: 'text' }).subscribe((data) => {
            debugger;
            const lines = data.split('\n');
            lines.forEach((line) => {
                const columns = line.split(',');
                console.log(columns);
            });
        });
    }
}
