import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { DetailsComponent } from './details/details.component';
import { ListDataComponent } from './list-data/list-data.component';

const routes: Routes = [
	// { path: 'list', component: ListDataComponent, children: [{ path: ':id', component: DetailsComponent }] },
	{ path: 'list/:id', component: ListDataComponent },
	{ path: 'list', component: ListDataComponent }
];

@NgModule({
	declarations: [
		AppComponent,
		ListDataComponent,
		DetailsComponent
	],
	imports: [
		RouterModule.forRoot(routes),
		BrowserModule,
		HttpClientModule
	],
	providers: [],
	bootstrap: [AppComponent]
})
export class AppModule { }
