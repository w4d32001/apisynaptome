import {
	Injectable,
	NestInterceptor,
	ExecutionContext,
	CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
	type: string;
	message: string[];
	data: T;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
	intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
		return next.handle().pipe(
			map(data => {
				// Manejo para endpoints que no retornan data (ej. Delete @HttpCode(204))
				if (data === undefined || data === null) {
					return {
						type: 'success',
						message: ['Operación exitosa'],
						data: {} as T,
					};
				}

				return {
					type: 'success',
					message: ['Operación exitosa'],
					data: data,
				};
			}),
		);
	}
}
