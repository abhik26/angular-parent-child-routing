import { Component, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Data } from '../data';
import { DataService } from '../data.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
	selector: 'app-list-data',
	templateUrl: './list-data.component.html',
	styleUrls: ['./list-data.component.css']
})
export class ListDataComponent implements OnInit {

	dataList!: Data[];
	dataDetails!: Data;
	dataObservable!: Observable<any>;

	constructor(private dataService: DataService, private route: ActivatedRoute, private router: Router) { }

	ngOnInit(): void {
		// console.log("inside ngOnInit of ListDataComponent");
		this.dataObservable = this.dataService.getData();
		console.log("type of:", (this.dataObservable instanceof Subject));

		this.dataObservable.subscribe(dataList => {
			this.dataList = dataList;
			console.log('data list:', this.dataList);

			if (this.route.snapshot.paramMap.get('id')) {
				this.dataDetails = this.dataList.find(e => '' + e.id == this.route.snapshot.paramMap.get('id'))!;
			}

			this.route.paramMap.subscribe(params => {
				let id: number = Number(params.get('id')!);
				console.log('id', id);

				this.dataDetails = this.dataList.find(e => e.id == id)!;
				console.log(this.dataDetails);
			});
		});

	}

	setChildData(data: Data): void {
		if (this.route.snapshot.paramMap.get('id')) {
			this.router.navigate(['..', data.id], { relativeTo: this.route });
		} else {
			this.router.navigate([data.id], { relativeTo: this.route });
		}
		// this.dataDetails = data;
	}

}
