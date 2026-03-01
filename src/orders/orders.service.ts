import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreateOrderDto } from './dto/create-order.dto';
import { Stripe } from 'stripe';

@Injectable()
export class OrdersService {
  private stripe: Stripe;

  constructor(private configService: ConfigService) {
    this.stripe = new Stripe(this.configService.get<string>('STRIPE_KEY')!);
  }

  async createStripe(createOrderDto: CreateOrderDto) {
    const session = await this.stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: 'egp',
            unit_amount: Math.round(createOrderDto.price * 100),
            product_data: {
              name: 'nest js',
              description: createOrderDto.description,
              images: [createOrderDto.logo],
            },
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: createOrderDto.urlSuccess,
      cancel_url: createOrderDto.urlCancel,
      client_reference_id: createOrderDto.user_id,
      customer_email: createOrderDto.email,
    });
    return session.url;
  }

  createPaypal() {
    return 'paypal checkout session created';
  }

  createOrder() {
    return 'order created';
  }
}
