import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appMynewcustomdir]'
})
export class MynewcustomdirDirective {

  constructor(private el:ElementRef) { 
    this.el.nativeElement.style.backgroundColor="Yellow"
  }

}
