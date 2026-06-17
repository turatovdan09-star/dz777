import { HeartFilled, HeartOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import {
  Alert,
  Button,
  Card,
  Col,
  Empty,
  Row,
  Spin,
  Space,
  Typography,
} from "antd";
import { useState } from "react";
import {
  getItems,
  getProductId,
  useAddToBasketMutation,
  useProductsQuery,
  useToggleFavoriteMutation,
} from "../store/products-store";
import { ProductDetailsModal } from "./product-details-modal";

export const Home = () => {
  const { data, isLoading, isError, error } = useProductsQuery();
  const toggleFavoriteMutation = useToggleFavoriteMutation();
  const addToBasketMutation = useAddToBasketMutation();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const products = getItems(data);

  const handleToggleFavorite = (item) => {
    toggleFavoriteMutation.mutate({
      productId: getProductId(item),
      isFavorite: item.isFavorite,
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
        description={error?.message || "Проверьте адрес API"}
        message="Не получилось загрузить товары"
        showIcon
        type="error"
      />
    );
  }

  return (
    <div>
      <Typography.Title level={2}>Товары</Typography.Title>

      {products.length === 0 ? (
        <Empty description="Товары не найдены" />
      ) : (
        <Row gutter={[24, 24]}>
          {products.map((item) => {
            const productId = getProductId(item);
            const isFavoritePending =
              toggleFavoriteMutation.isPending &&
              toggleFavoriteMutation.variables?.productId === productId;
            const isBasketPending =
              addToBasketMutation.isPending &&
              addToBasketMutation.variables === productId;

            return (
              <Col key={productId} xs={24} sm={12} md={8} lg={6}>
                <Card
                  hoverable
                  className="product-card"
                  cover={
                    <img
                      alt={item.title || item.name}
                      src={item.image || item.images?.[0]}
                    />
                  }
                  onClick={() => setSelectedProduct(item)}
                >
                  <Button
                    aria-label={
                      item.isFavorite
                        ? "Удалить из избранного"
                        : "Добавить в избранное"
                    }
                    className="favorite-button"
                    danger={item.isFavorite}
                    icon={item.isFavorite ? <HeartFilled /> : <HeartOutlined />}
                    loading={isFavoritePending}
                    shape="circle"
                    type={item.isFavorite ? "primary" : "default"}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleToggleFavorite(item);
                    }}
                  />

                  <Card.Meta
                    description={item.description}
                    title={item.title || item.name}
                  />

                  <Space direction="vertical" size={12} className="product-footer">
                    <Typography.Title level={4} className="product-price">
                      {item.price ? `${item.price} $` : "Цена не указана"}
                    </Typography.Title>

                    <Button
                      block
                      icon={<ShoppingCartOutlined />}
                      loading={isBasketPending}
                      type="primary"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleAddToBasket(item);
                      }}
                    >
                      В корзину
                    </Button>
                  </Space>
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
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
};
