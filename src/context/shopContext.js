import React, { Component } from 'react'
import Client from "shopify-buy";

const client = Client.buildClient({
  domain: "your-shop-name.myshopify.com",
  storefrontAccessToken: "your-storefront-access-token",
});

export class shopContext extends Component {
  render() {
    return (
      <div>shopContext</div>
    )
  }
}

export default shopContext