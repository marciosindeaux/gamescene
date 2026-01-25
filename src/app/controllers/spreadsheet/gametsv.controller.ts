import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export default class GametsvController {
    private url: string = `https://docs.google.com/spreadsheets/d/e/2PACX-1vTl4uSWIxpnW5t9IT7fKe0slxu_FAaEHAzHEPe0BwdH6TbCuIezjBwCMo2skbPabLJoDJnzOoqarJx2/pub?gid=618428972&single=true&output=tsv`;
    constructor(private http: HttpClient) {}

    getTSVData(): Observable<string[]> {
        return this.http.get(this.url, { responseType: 'text' }).pipe(
            map((data) => {
                return data.split('\n').map((line) => line.trim());
            }),
        );
    }
}
