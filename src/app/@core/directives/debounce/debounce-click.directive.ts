import { Directive, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';
import { Subject } from 'rxjs/internal/Subject';
import { debounceTime } from 'rxjs/operators';


@Directive({
    // eslint-disable-next-line @angular-eslint/directive-selector
    selector: '[debounceClick]'
})
export class DebounceClickDirective implements OnInit {
    @Input() debounceTime = 1000;
    @Output() debounceEvent = new EventEmitter();
    clicks = new Subject();

    // eslint-disable-next-line @typescript-eslint/no-empty-function
    constructor() {
    }

    ngOnInit() {
      this.clicks.asObservable().pipe(
           debounceTime(this.debounceTime)
       ).subscribe(e => this.debounceEvent.emit(e));
    }



    @HostListener('click', ['$event'])
    clickEvent(event) {
        event.preventDefault();
        event.stopPropagation();
        this.clicks.next(event);
    }

}
