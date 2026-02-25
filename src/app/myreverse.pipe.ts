import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myreverse'
})
export class MyreversePipe implements PipeTransform {

  // transform(value: unknown, ...args: unknown[]): unknown {
  //   return null;
  // }


  //reverse - string

  transform(value:string): string {
    return value.split('').reverse().join('');
  }

}
