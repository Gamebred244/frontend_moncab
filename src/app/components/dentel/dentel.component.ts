import { Component, EventEmitter, Input, Output } from '@angular/core';
// import $ from "jquery";
import * as $ from 'jquery/dist/jquery.min.js';
@Component({
  selector: 'app-dentel',
  templateUrl: './dentel.component.svg',
  styleUrls: ['./dentel.component.scss'],
})
export class DentelComponent {
  @Input()
  read_only=false;
  @Input()
  set set_dental_list(value) {
    this.set_list_dental_num = value && value.length>0 ?  JSON.parse(value) : this.set_list_dental_num;
    if (this.set_list_dental_num && this.set_list_dental_num.length > 0) {
      this.set_list_dental_num.forEach((item) => {
        this.setValue( item.num, item.type , false );
      });
    }
    console.log(this.set_list_dental_num)

  }
  set_list_dental_num: any[] = [];
  @Output()
  dentalSeleted:EventEmitter<unknown> = new EventEmitter<unknown>();
  toggelColor(event, num, type = 'parent') {
    if(this.read_only) return;
    if (event) {
      event.stopPropagation();
      event.stopImmediatePropagation();
    }
    this.setValue(num, type,true)
    this.dentalSeleted.emit( JSON.stringify(this.set_list_dental_num) );
  }
  setValue(num, type = 'parent' , edit:boolean){
    const id_1 = type == 'parent' ? '.tooth-' : '.child-tooth-';
    if (
      $(id_1 + num + '-parent').css('fill') == 'none' ||
      $(id_1 + num).css('fill') == 'none'
    ) {
      $(id_1 + num + '-parent').css('fill', 'rgb(152,188,219)');
      $(id_1 + num).css('fill', 'rgb(152,188,219)');
      if(edit)
        this.set_list_dental_num.push({ type: (type == 'parent' ? type : 'child'), num: num })
    } else {
      $(id_1 + num + '-parent').css('fill', 'none');
      $(id_1 + num).css('fill', 'none');
      if(edit) {
        this.set_list_dental_num =  this.set_list_dental_num.filter(a=> a.num !== num);
      }
    }
  }
}
