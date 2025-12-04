import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, FlatList, useWindowDimensions, ScrollView, Pressable, Animated } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { FontAwesome5 } from '@expo/vector-icons';
import { addToCart as addToCartAction } from '../store/cartSlice';

const ProductDetailsScreen = ({ route }) => {
	const productFromState = useSelector(state => state.products.selectedProduct);
	const products = useSelector(state => state.products.products);
	const productId = route?.params?.productId;
	const product = productFromState || (productId ? products.find(p => p.id === productId) : null);
	const [selectedSize, setSelectedSize] = useState(null);
  const { width } = useWindowDimensions();
  const [isPressed, setIsPressed] = useState(false);
  const dispatch = useDispatch();

  const addToCart = () => {
	if (product) {
	  const payload = { product, size: selectedSize };
	  dispatch(addToCartAction(payload));
	  alert('Produit ajouté au panier!');
	}
  };

  useEffect(() => {
    if (product && product.sizes && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  if (!product) return null;

  return (
	<ScrollView>
	  <FlatList
		data={product.images}
		renderItem={({ item }) => (
		  <Image source={{ uri: item }} style={{ width, aspectRatio: 1 }} />
		)}
		horizontal
		showsHorizontalScrollIndicator={false}
		pagingEnabled
		keyExtractor={(item, index) => index.toString()}
	  />

			<View style={{ padding: 20 }}>
				<Text style={styles.title}>{product.name}</Text>
				<Text style={styles.price}>{product.price} €</Text>
				<Text style={styles.description}>{product.description}</Text>

				<Text style={{ marginTop: 12, marginBottom: 6, fontWeight: '600' }}>Choisir la taille</Text>
				<View style={styles.sizesContainer}>
					{product.sizes.map((s) => (
						<Pressable
							key={s}
							onPress={() => setSelectedSize(s)}
							style={[
								styles.sizeButton,
								selectedSize === s && styles.sizeButtonSelected,
							]}
						>
							<Text style={[styles.sizeText, selectedSize === s && styles.sizeTextSelected]}>{s}</Text>
						</Pressable>
					))}
				</View>
			</View>

			<Pressable 
				onPress={addToCart} 
				style={[styles.button, isPressed && styles.buttonPressed]}
				onPressIn={() => setIsPressed(true)}
				onPressOut={() => setIsPressed(false)}
			>
				<FontAwesome5 name="shopping-cart" size={18} color="#fff" style={{ marginRight: 8 }} />
				<Text style={styles.buttonText}>Ajouter au panier</Text>
			</Pressable>
	</ScrollView>
  );
};

const styles = StyleSheet.create({
  title: {
	fontSize: 24,
	fontWeight: '500',
	marginVertical: 10,
  },
	price: {
		fontSize: 20,
		fontWeight: '600',
		marginTop: 6,
	},
	description: {
		color: 'gray',
		marginTop: 8,
		lineHeight: 18,
	},
	sizesContainer: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		marginTop: 6,
	},
	sizeButton: {
		borderWidth: 1,
		borderColor: '#d1d1d1',
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 8,
		marginRight: 8,
		marginBottom: 8,
		backgroundColor: '#fff',
	},
	sizeButtonSelected: {
		backgroundColor: '#f1c40f',
		borderColor: '#f1c40f',
	},
	sizeText: {
		color: '#000',
		fontWeight: '500',
	},
	sizeTextSelected: {
		color: '#000',
		fontWeight: '700',
	},
  button: {
	backgroundColor: '#000000',
	paddingVertical: 16,
	paddingHorizontal: 24,
	marginHorizontal: 20,
	marginBottom: 20,
	borderRadius: 12,
	alignItems: 'center',
	justifyContent: 'center',
	flexDirection: 'row',
	shadowColor: '#000000',
	shadowOffset: {
	  width: 0,
	  height: 4,
	},
	shadowOpacity: 0.3,
	shadowRadius: 8,
	elevation: 6,
  },
  buttonPressed: {
	backgroundColor: '#333333',
	shadowOpacity: 0.5,
	elevation: 8,
	transform: [{ scale: 0.98 }],
  },
  buttonText: {
	color: '#fff',
	fontSize: 16,
	fontWeight: '600',
	letterSpacing: 0.5,
  },
});

export default ProductDetailsScreen;