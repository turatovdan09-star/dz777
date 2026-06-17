import { HeartFilled } from "@ant-design/icons";
import { Alert, Button, Card, Col, Empty, Row, Spin, Typography } from "antd";
import { useState } from "react";
import {
  getItems,
  getProduct,
  getProductId,
  useAddToBasketMutation,
  useFavoritesQuery,
  useToggleFavoriteMutation,
} from "../store/products-store";
import { ProductDetailsModal } from "./product-details-modal";

export const Favorites = () => {
  const { data, isLoading, isError, error } = useFavoritesQuery();
  const toggleFavoriteMutation = useToggleFavoriteMutation();
  const addToBasketMutation = useAddToBasketMutation();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const favorites = getItems(data);

  const handleDelete = (item) => {
    toggleFavoriteMutation.mutate({
      productId: getProductId(item),
      isFavorite: true,
    });
  };

  const handleAddToBasket = (item) => {
    addToBasketMutation.mutate(getProductId(item));
  };

  const selectedProductId = selectedProduct ? getProductId(selectedProduct) : null;
  const isSelectedFavoritePending =
    toggleFavoriteMutation.isPending &&
    toggleFavoriteMutation.variables?.productId === selectedProductId;
  const isSelectedBasketPending =
    addToBasketMutation.isPending &&
    addToBasketMutation.variables === selectedProductId;

  if (isLoading) {
    return (
      <div className="page-center">
        <Spin size="large" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert
        description={
          error?.message || "Проверьте авторизацию или адрес API"
        }
        message="Не получилось загрузить избранное"
        showIcon
        type="error"
      />
    );
  }

  return (
    <div>
      <Typography.Title level={2}>Избранное</Typography.Title>

      {favorites.length === 0 ? (
        <Empty description="В избранном пока пусто" />
      ) : (
        <Row gutter={[24, 24]}>
          {favorites.map((item) => {
            const product = getProduct(item);
            const productId = getProductId(item);
            const isPending =
              toggleFavoriteMutation.isPending &&
              toggleFavoriteMutation.variables?.productId === productId;

            return (
              <Col key={productId} xs={24} sm={12} md={8} lg={6}>
                <Card
                  hoverable
                  className="product-card"
                  cover={
                    <img
                      alt={product.title || product.name}
                      src={product.image || product.images?.[0]}
                    />
                  }
                  onClick={() => setSelectedProduct({ ...item, isFavorite: true })}
                >
                  <Button
                    danger
                    className="favorite-button"
                    icon={<HeartFilled />}
                    loading={isPending}
                    shape="circle"
                    type="primary"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleDelete(item);
                    }}
                  />

                  <Card.Meta
                    description={product.description}
                    title={product.title || product.name}
                  />

                  <Typography.Title level={4} className="product-price">
                    {product.price ? `${product.price} $` : "Цена не указана"}
                  </Typography.Title>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}

      <ProductDetailsModal
        isBasketPending={isSelectedBasketPending}
        isFavoritePending={isSelectedFavoritePending}
        open={Boolean(selectedProduct)}
        product={selectedProduct}
        onAddToBasket={handleAddToBasket}
        onClose={() => setSelectedProduct(null)}
        onToggleFavorite={handleDelete}
      />
    </div>
  );
};
