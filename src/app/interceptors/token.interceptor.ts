import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem("token");

  if (!token || req.url.includes('/login')) {
    return next(req);
  }
  const newReq = req.clone({
    setHeaders: {
      Authorization : `Bearer ${token}`
    }
  })
  // console.log("interceptor: ",newReq);
  
  return next(newReq);
};
