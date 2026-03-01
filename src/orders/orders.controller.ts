import { Body, Controller, Post, ValidationPipe } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('checkout-completed')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // @desc create stripe checkout session
  // @route POST /checkout-completed/stripe
  // @access [user pays]
  @Post('/stripe')
  createStripe(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    )
    createOrderDto: CreateOrderDto,
  ) {
    return this.ordersService.createStripe(createOrderDto);
  }

  // @desc create paypal checkout session
  // @route POST /checkout-completed/paypal
  // @access [user pays]
  @Post('/paypal')
  createPaypal(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    )
    createOrderDto: CreateOrderDto,
  ) {
    return this.ordersService.createPaypal();
  }

  // @desc when user completes checkout, create order in database
  // @route POST /checkout-completed
  // @access [user pays]
  @Post()
  createOrder(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    )
    createOrderDto: CreateOrderDto,
  ) {
    return this.ordersService.createOrder();
  }
}
