import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { first, Observable, ReplaySubject, Subject } from 'rxjs';
import { Data } from './data';


@Injectable({
	providedIn: 'root'
})
export class DataService {

	// private dataListSubject: Subject<Data[]> = new BehaviorSubject<Data[]>([]);
	private dataListSubject: Subject<Data[]> = new ReplaySubject<Data[]>(0);
	private apiCalled: boolean = false;

	constructor(private httpClient: HttpClient) { }

	getData(): Observable<Data[]> {
		if (!this.apiCalled) {
			this.apiCalled = true;
			console.log("call rest api");
			this.httpClient.get<Data[]>('https://jsonplaceholder.typicode.com/todos/').pipe(first()).subscribe(value => {
				this.dataListSubject.next(value);
			});
		}

		return this.dataListSubject.asObservable();
	}
}
