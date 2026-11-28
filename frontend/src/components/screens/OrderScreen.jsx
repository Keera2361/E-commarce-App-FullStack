import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, ListGroup, Image, Card, Button } from 'react-bootstrap';
import Message from '../Message.jsx';
import Loader from '../Loader.jsx';
import { getOrderDetails, payOrder, deliverOrder } from '../../actions/orderActions';
import { ORDER_PAY_RESET, ORDER_DELIVER_RESET } from '../../constants/orderConstants';

function OrderScreen() {
    const { id } = useParams()
    const dispatch = useDispatch()

    const orderDetails = useSelector((state) => state.orderDetails)
    const { order, loading, error } = orderDetails

    const orderPay = useSelector((state) => state.orderPay)
    const { loading: loadingPay, success: successPay } = orderPay

    const orderDeliver = useSelector((state) => state.orderDeliver)
    const { loading: loadingDeliver, success: successDeliver } = orderDeliver

    const userLogin = useSelector((state) => state.userLogin)
    const { userInfo } = userLogin

    useEffect(() => {
        if (!order || order._id !== Number(id) || successPay || successDeliver) {
            dispatch({ type: ORDER_PAY_RESET })
            dispatch({ type: ORDER_DELIVER_RESET })
            dispatch(getOrderDetails(id))
        }
    }, [dispatch, id, order, successPay, successDeliver])

    const payHandler = () => {
        dispatch(payOrder(id))
    }

    const deliverHandler = () => {
        dispatch(deliverOrder(order))
    }

    return loading ? (
        <Loader />
    ) : error ? (
        <Message variant='danger'>{error}</Message>
    ) : (
        <>
            <h3 className='mt-3'>Order #{order._id}</h3>
            <Row>
                <Col md={8}>
                    <ListGroup variant='flush'>
                        <ListGroup.Item>
                            <h5>Shipping</h5>
                            <p><strong>Name: </strong>{order.user && order.user.name}</p>
                            <p><strong>Email: </strong>{order.user && order.user.email}</p>
                            <p>
                                <strong>Address: </strong>
                                {order.shippingAddress && (
                                    <>
                                        {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
                                        {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                                    </>
                                )}
                            </p>
                            {order.isDelivered ? (
                                <Message variant='success'>Delivered on {order.deliveredAt?.substring(0, 10)}</Message>
                            ) : (
                                <Message variant='warning'>Not Delivered</Message>
                            )}
                        </ListGroup.Item>

                        <ListGroup.Item>
                            <h5>Payment Method</h5>
                            <p><strong>Method: </strong>{order.paymentMethod}</p>
                            {order.isPaid ? (
                                <Message variant='success'>Paid on {order.paidAt?.substring(0, 10)}</Message>
                            ) : (
                                <Message variant='warning'>Not Paid</Message>
                            )}
                        </ListGroup.Item>

                        <ListGroup.Item>
                            <h5>Order Items</h5>
                            {order.orderItems && order.orderItems.length === 0 ? (
                                <Message>Order is empty</Message>
                            ) : (
                                <ListGroup variant='flush'>
                                    {order.orderItems && order.orderItems.map((item, index) => (
                                        <ListGroup.Item key={index}>
                                            <Row className='align-items-center'>
                                                <Col md={2}>
                                                    <Image src={item.image} alt={item.name} fluid rounded />
                                                </Col>
                                                <Col>
                                                    <Link to={`/product/${item.product}`}>{item.name}</Link>
                                                </Col>
                                                <Col md={4}>
                                                    {item.qty} x ₹{item.price} = ₹{(item.qty * item.price).toFixed(2)}
                                                </Col>
                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            )}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>

                <Col md={4}>
                    <Card>
                        <ListGroup variant='flush'>
                            <ListGroup.Item>
                                <h5>Order Summary</h5>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Items:</Col>
                                    <Col>₹{order.orderItems ? order.orderItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2) : '0.00'}</Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Shipping:</Col>
                                    <Col>₹{order.shippingPrice}</Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Tax:</Col>
                                    <Col>₹{order.taxPrice}</Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col><strong>Total:</strong></Col>
                                    <Col><strong>₹{order.totalPrice}</strong></Col>
                                </Row>
                            </ListGroup.Item>

                            {!order.isPaid && (
                                <ListGroup.Item>
                                    {loadingPay ? (
                                        <Loader />
                                    ) : (
                                        <Button
                                            type='button'
                                            className='btn-block w-100'
                                            variant='dark'
                                            onClick={payHandler}
                                        >
                                            Mark as Paid
                                        </Button>
                                    )}
                                </ListGroup.Item>
                            )}

                            {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
                                <ListGroup.Item>
                                    {loadingDeliver ? (
                                        <Loader />
                                    ) : (
                                        <Button
                                            type='button'
                                            className='btn-block w-100'
                                            variant='dark'
                                            onClick={deliverHandler}
                                        >
                                            Mark as Delivered
                                        </Button>
                                    )}
                                </ListGroup.Item>
                            )}
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </>
    )
}

export default OrderScreen
