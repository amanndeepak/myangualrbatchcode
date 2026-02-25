import {HttpInterceptorFn} from '@angular/common/http'
import { catchError, throwError } from 'rxjs'


export const authInterceptor:HttpInterceptorFn =(req,next) => {
 
    const token= localStorage.getItem('token') ?? ''


    const cloned = req.clone({
        setHeaders:token ?  {Authorization:`Bearer ${token}` } : {}
    })

    return next(cloned).pipe(
        catchError((err)=>
            {console.log('Interceptor error',err)
             return throwError(()=> err)
            })
    )

}