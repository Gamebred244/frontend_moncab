import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { RefDemoEntity } from '@core/models/ref-demo-entity/ref-demo-entity.model';
import { RefDemoEntityService } from '@core/services/ref-demo-entity/ref-demo-entity.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-ref-demo-entity-select-list-table',
  templateUrl: './ref-demo-entity-select-list-table.component.html',
  styleUrls: ['./ref-demo-entity-select-list-table.component.scss']
})
export class RefDemoEntitySelectListTableComponent extends BaseComponent implements OnInit, OnDestroy {

  @ViewChild('selectRefDemoEntity') selectRefDemoEntity;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  @Output() refDemoEntityListSelected: EventEmitter<any> = new EventEmitter();
  @Output() removeDomaineFromSelectedList: EventEmitter<unknown> = new EventEmitter();
  @Input() refDemoEntityList: RefDemoEntity[] = [];
  @Input() readOnly: boolean;
  loading:boolean;
  allRefDemoEntityList: RefDemoEntity[] = [];
  checkAll: boolean;
  nameFilter: string;
  subscription: Subscription = new Subscription();
  // Access to Modal
  refDemoEntityModal :boolean;
  formGroupFilter: FormGroup;
  total: number;

  constructor(private refDemoEntityService:RefDemoEntityService,private fb: FormBuilder) {
    super();
    this.createForm()
  }

  ngOnInit() {
    this.loadRefDemoEntityList();

  }


  createForm() {
    this.formGroupFilter = this.fb.group({
      'code': [''],
      'libelle': ['']
      })
  }
  reset() {
    this.formGroupFilter.reset({ libelle: '', code: '' });
    this.refDemoEntityList = [];
  }
  changeFormValue(){
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    this.formGroupFilter.valueChanges.subscribe(()=>{

    })
  }
  public loadRefDemoEntityList() {
    const criteria = {listName:"allTarifSupplementaireChoixList"}
    const subscription = this.refDemoEntityService.getList(criteria)
      .subscribe(list => {
        //juste for test
        if (list && list[criteria.listName].length > 0) {
          list = list[criteria.listName];
        }else{
          list=[];
        }
        this.allRefDemoEntityList = list;
        if (this.allRefDemoEntityList && this.refDemoEntityList) {
          for (const refDemoEntity of this.refDemoEntityList) {
            const index = this.allRefDemoEntityList.findIndex(element => element.id === refDemoEntity.id);
            if (index > -1) {
              this.allRefDemoEntityList.splice(index, 1);
            }
          }
        }
        this.total= this.allRefDemoEntityList.length

      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }


  addRefDemoEntitySelected(): void {

    if (!this.refDemoEntityList) {
      this.refDemoEntityList = [];
    }
    if (this.allRefDemoEntityList) {
      for (const refDemoEntity of this.allRefDemoEntityList) {
        if (refDemoEntity.selectedObject) {
          refDemoEntity.selectedObject = false;
          const index = this.refDemoEntityList.findIndex(element => element.id === refDemoEntity.id);
          if (index < 0) {
            this.refDemoEntityList= this.updateList(this.refDemoEntityList,refDemoEntity);
          }
        }
      }
      this.nameFilter = '';
      this.removeSelected('allRefDemoEntityList','refDemoEntityList');
      this.refDemoEntityListSelected.emit(this.refDemoEntityList);
    }

  }


  removeSelected(namelistAll,nameListSelected): void {
    for (const refDemoEntity of this[nameListSelected]) {
      const index = this[namelistAll].findIndex(element => element.id === refDemoEntity.id);
      if (index > -1) {
        this[namelistAll].splice(index, 1);
      }
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public removeOneItem(item: any,listName,emit=true,emitName) {

   // this.refDemoEntityList.splice(index, 1);
    this.refDemoEntityList = this[listName].filter(d => d.id !== item.id);
    // this.refDemoEntityListSelected.emit(this.refDemoEntityList);
    if(emit)
      this[emitName].emit({id: item.id, list: this.refDemoEntityList});
    else
      return item;
  }

  public removeAlltem(listName='refDemoEntityList',emitName ="removeDomaineFromSelectedList") {

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const refDemoEntityList : any[]= this.refDemoEntityList.filter(d => d.selectedObject == true);


    for (const item of refDemoEntityList) {
      this.removeOneItem(item,listName,false,emitName)
    }

    this[emitName].emit({id: null, list: this.refDemoEntityList , item:refDemoEntityList});
  }
  hasSelectElement=(listName)=>{
    return this[listName].findIndex(d => d.selectedObject == true)!=-1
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
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const deSelect:any[] = tableRef.data.filter(a=>a.selectedObject==true);
        return deSelect.length==tableRef.data.length? true : false;
    }else{
        return false;
    }
  }
  closeRefDemoEntityModalView() {
    this.refDemoEntityModal= false;
  }
  openRefDemoEntityModalView() {
      this.refDemoEntityModal= true;
  }
  public override ngOnDestroy() {

    this.reset();
    this.subscription.unsubscribe();
  }
}
