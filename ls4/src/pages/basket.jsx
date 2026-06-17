import { DeleteOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Empty, List, Space, Spin, Typography } from "antd";
import {
  getItems,
  getProduct,
  getProductId,
  useBasketQuery,
  useDeleteFromBasketMutation,
} from "../store/products-store";

export const Basket = () => {
  const { data, isLoading, isError, error } = useBasketQuery();
  const deleteFromBasketMutation = useDeleteFromBasketMutation();
  const basketItems = getItems(data);

  const totalPrice = basketItems.reduce((sum, item) => {
    const product = getProduct(item);
    const count = item.count || item.quantity || 1;
    return sum + Number(product.price || 0) * count;
  }, 0);

  const handleDelete = (item) => {
    deleteFromBasketMutation.mutate(getProductId(item));
  };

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
        type="error"
        showIcon
        message="Не получилось загрузить корзину"
        description={error?.message || "Проверьте авторизацию или адрес API"}
      />
    );
  }

  return (
    <div>
      <Typography.Title level={2}>Корзина</Typography.Title>

      {basketItems.length === 0 ? (
        <Empty description="Корзина пуста" />
      ) : (
        <Space direction="vertical" size={20} className="basket-layout">
          <List
            grid={{ gutter: 20, xs: 1, sm: 1, md: 2, lg: 2 }}
            dataSource={basketItems}
            renderItem={(item) => {
              const product = getProduct(item);
              const productId = getProductId(item);
              const count = item.count || item.quantity || 1;
              const isDeletePending =
                deleteFromBasketMutation.isPending &&
                deleteFromBasketMutation.variables === productId;

              return (
                <List.Item>
                  <Card className="basket-card">
                    <div className="basket-item">
                      <img
                        alt={product.title || product.name}
                        src={product.image || product.images?.[0]}
                      />

                      <div className="basket-info">
                        <Typography.Title level={4}>
                          {product.title || product.name}
                        </Typography.Title>
                        <Typography.Text type="secondary">
                          Количество: {count}
                        </Typography.Text>
                        <Typography.Title level={5} className="basket-price">
                          {product.price ? `${product.price} $` : "Цена не указана"}
                        </Typography.Title>
                      </div>

                      <Button
                        danger
                        icon={<DeleteOutlined />}
                        loading={isDeletePending}
                        onClick={() => handleDelete(item)}
                      >
                        Удалить
                      </Button>
                    </div>
                  </Card>
                </List.Item>
              );
            }}
          />

          <Card className="basket-total">
            <Typography.Title level={3}>Итого: {totalPrice} $</Typography.Title>
          </Card>
        </Space>
      )}
    </div>
  );
};
