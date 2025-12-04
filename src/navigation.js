import React from 'react';
import { NavigationContainer } from "@react-navigation/native";
import ProductDetailsScreen from "./screens/ProductDetailsScreen";
import ProductsScreen from "./screens/ProductsScreen";
import ShoppingCart from "./screens/ShoppingCart";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useSelector } from 'react-redux';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  const CartIcon = ({ navigation }) => {
    const items = useSelector(state => state.cart.items);
    const totalCount = items.reduce((sum, it) => sum + (it.quantity || 0), 0);

    return (
      <Pressable 
        onPress={() => navigation.navigate('Cart')}
        style={{ flexDirection: 'row', alignItems: 'center' }}
      >
        <FontAwesome5 name='shopping-cart' size={18} color='gray' />
        <Text style={{ marginLeft: 6, fontWeight: '500' }}>{totalCount}</Text>
      </Pressable>
    );
  };
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Products"
          component={ProductsScreen}
          options={({ navigation }) => ({
            headerRight: () => <CartIcon navigation={navigation} />,
          })}
        />
        <Stack.Screen
          name="Product Details"
          component={ProductDetailsScreen}
          options={({ navigation }) => ({ presentation: 'modal', headerRight: () => <CartIcon navigation={navigation} /> })}
        />
        <Stack.Screen name="Cart" component={ShoppingCart} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;