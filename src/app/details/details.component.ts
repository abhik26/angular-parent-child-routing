import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Data } from '../data';
import { DataService } from '../data.service';

@Component({
	selector: 'app-details',
	templateUrl: './details.component.html',
	styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {

	dataList: Data[] = [];
	@Input() currentData!: Data;
	id!: string;

	constructor(private dataService: DataService, private route: ActivatedRoute) {
	}

	ngOnInit(): void {
		console.log("inside ngOnInit of DetailsComponent");

		// this.dataService.getData().subscribe(data => {
		// 	this.dataList = data;
		// 	console.log('data list for child', this.dataList);
		// 	this.currentData = this.dataList.find(e => '' + e.id == this.route.snapshot.paramMap.get('id'))!;
		// });

		// this.route.paramMap.subscribe(params => {
		// 	this.id = params.get('id')!;
		// 	console.log('id', this.id);

		// 	this.currentData = this.dataList.find(e => '' + e.id == this.id)!;
		// 	console.log(this.currentData);
		// });

	}
}
