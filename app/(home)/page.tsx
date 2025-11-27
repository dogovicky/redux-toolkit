'use client'
import CakeView from "../cake/page";
import IceCreamView from "../ice-cream/page";
import UsersView from "../users/page";
import { Provider } from "react-redux";
import store from "@/store/store";

export default function Home() {
  return (
    <>
      <Provider store={store}>
        <div>
        <CakeView />
        <IceCreamView />
        <UsersView />
      </div>
      </Provider>
    </>
  );
}
