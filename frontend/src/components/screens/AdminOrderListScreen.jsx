import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Table, Button } from 'react-bootstrap';
import Loader from '../Loader.jsx';
import Message from '../Message.jsx';
import { listOrders } from '../../actions/orderActions';

function AdminOrderListScreen() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const orderList = useSelector((state) => state.orderList)
    const { loading, error, orders } = orderList

    const userLogin = useSelector((state) => state.userLogin)
    const { userInfo } = userLogin

    useEffect(() => {
        if (userInfo && userInfo.isAdmin) {
            dispatch(listOrders())
        } else {
            navigate('/login')
        }
    }, [dispatch, navigate, userInfo])

    return (
        <>
            <h3 className='mt-3'>Orders</h3>
            {loading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>{error}</Message>
            ) : (
                <Table striped bordered hover responsive className='table-sm mt-3'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>USER</th>
                            <th>DATE</th>
                            <th>TOTAL</th>
                            <th>PAID</th>
                            <th>DELIVERED</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders && orders.map((order) => (
                            <tr key={order._id}>
                                <td>{order._id}</td>
                                <td>{order.user && order.user.name}</td>
                                <td>{order.createdAt?.substring(0, 10)}</td>
                                <td>₹{order.totalPrice}</td>
                                <td>
                                    {order.isPaid ? (
                                        order.paidAt?.substring(0, 10)
                                    ) : (
                                        <span style={{ color: 'red' }}>✗</span>
                                    )}
                                </td>
                                <td>
                                    {order.isDelivered ? (
                                        order.deliveredAt?.substring(0, 10)
                                    ) : (
                                        <span style={{ color: 'red' }}>✗</span>
                                    )}
                                </td>
                                <td>
                                    <Link to={`/order/${order._id}`}>
                                        <Button variant='dark' className='btn-sm'>
                                            Details
                                        </Button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </>
    )
}

export default AdminOrderListScreen
