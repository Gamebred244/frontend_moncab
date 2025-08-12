import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { RefDemoEntity } from '@core/models/ref-demo-entity/ref-demo-entity.model';
import { RefDemoEntityService } from '@core/services/ref-demo-entity/ref-demo-entity.service';
import { Subscription } from 'rxjs/internal/Subscription';


@Component({
  selector: 'app-ref-demo-entity-form-add-list-table',
  templateUrl: './ref-demo-entity-form-add-list-table.component.html',
  styleUrls: ['./ref-demo-entity-form-add-list-table.component.scss']
})
export class RefDemoEntityFormAddTableComponent extends BaseComponent implements  OnDestroy {

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  @Output() refDemoEntityListSelected: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  @Output() removeDomaineFromSelectedList: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  refDemoEntityList: any[] = [];
  @Input()
  readOnly = false;
  // eslint-disable-next-line @angular-eslint/no-input-rename
  @Input('idItem')
  set _idItem(value: number){
    this.idItem =value;
    if(this.idItem)
    this.loadRefDemoEntityList();
  }
  idItem!: number;
  loading = false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private allRefDemoEntityList: any[] = [];
  private nameFilter!: string;
  private subscription: Subscription = new Subscription();
  total!: number;
  editCache: { [key: string]: { edit: boolean; data: RefDemoEntity } } = {};

  constructor(private refDemoEntityService:RefDemoEntityService,private fb: FormBuilder) {
    super();
  }





  //reset
  loadRefDemoEntityList() {
    if(this.idItem){
      const criteria = {listName:"allTarifSupplementaireChoixList"}
      const subscription = this.refDemoEntityService.getList(criteria)
        .subscribe((list: unknown[]) => {
          //juste for test
          if (list && list[criteria.listName].length > 0) {
            list = list[criteria.listName];
          }else{
            list=[];
          }
          this.allRefDemoEntityList = list;

        this.addCollection(this.allRefDemoEntityList)

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        }, (error: any) => this.handleError(error));
      this.subscription.add(subscription);
    }
  }
  addCollection(list:unknown[]){
    this.refDemoEntityList=list;
    if(this.refDemoEntityList && this.refDemoEntityList.length>0){
      this.refDemoEntityList.map(a=>{
        a.id_=a.id
      return  a
      })
      this.updateEditCache();
      this.total= this.refDemoEntityList.length;
    }
  }
  addRow(): void {
    const obj = new RefDemoEntity();
    obj.id_= this.generateId()
    obj.add= true;
    this.refDemoEntityList = [
      obj,
      ...this.refDemoEntityList
    ];
    this.updateEditCache();
    this.startEdit(`${obj.id_}`)
  }

  removeSelected(namelistAll: string | number,nameListSelected: string | number): void {
    for (const refDemoEntity of this[nameListSelected]) {
      const index = this[namelistAll].findIndex((element: { id_: unknown; }) => element.id_ === refDemoEntity.id_);
      if (index > -1) {
        this[namelistAll].splice(index, 1);
      }
    }
  }



  hasSelectElement=(listName: string | number)=>{
    return this[listName].findIndex((d: { selectedObject: boolean; }) => d.selectedObject == true)!=-1
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  selectOrDeselectAll(event: any,tableRef) {
    if(tableRef && tableRef.data){
       for (const refDemoEntity of tableRef.data) {
         refDemoEntity.selectedObject = event;
       }
     }
   }

  isCheckAll(tableRef){
    if( tableRef.data && tableRef.data.length>0){
        const deSelect:unknown[] = tableRef.data.filter(a=>a.selectedObject==true);
        return deSelect.length==tableRef.data.length? true : false;
    }else{
        return false;
    }
  }
  startEdit(id_: string): void {
    this.editCache[id_].edit = true;
  }

  cancelEdit(id_: string): void {
    const index = this.refDemoEntityList.findIndex(item => item.id_ === id_);
    this.editCache[id_] = {
      data: { ...this.refDemoEntityList[index] },
      edit: false
    };
    if(this.editCache[id_].data.add == true){
      this.deleteRow(id_)
    }
  }

  saveEdit(id_: string): void {
    const index = this.refDemoEntityList.findIndex(item => item.id_ === id_);
    this.editCache[id_].data.add=false
    Object.assign(this.refDemoEntityList[index], this.editCache[id_].data);
    this.editCache[id_].edit = false;
    this.refDemoEntityListSelected.emit(this.refDemoEntityList)
  }

  updateEditCache(): void {
    this.refDemoEntityList.forEach(item => {
      this.editCache[item.id_] = {
        edit: false,
        data: { ...item }
      };
    });
  }



  deleteRow(id_: unknown): void {
    this.refDemoEntityList = this.refDemoEntityList.filter(d => (  d.id_ != id_));
    this.updateEditCache();
  }
  deletAllRow(listName='refDemoEntityList',emitName ="removeDomaineFromSelectedList") {

    const refDemoEntityDeleteList= this[listName].filter((d: { selectedObject: boolean; }) => d.selectedObject == true);
    this[listName]= this[listName].filter((d: { selectedObject: boolean; }) => d.selectedObject != true);
    this.updateEditCache();
    this[emitName].emit({id: null, list: this[listName] , item:refDemoEntityDeleteList});
  }
  generateId():string {
    let text = "";
    const possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    for (let i = 0; i < 5; i++)
      text += possible.charAt(Math.floor(Math.random() * possible.length));

    return text;
  }
  public override ngOnDestroy() {

    this.subscription.unsubscribe();
  }

}
