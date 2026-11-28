import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col } from 'react-bootstrap';
import ProductScreen from './screens/productScreen.jsx';
import Loader from './Loader.jsx';
import Message from './Message.jsx';
import { listProducts } from '../actions/productActions';

function Home() {
    const dispatch = useDispatch()
    const productList = useSelector((state) => state.productList)
    const { loading, error, products } = productList

    useEffect(() => {
        dispatch(listProducts())
    }, [dispatch])

    return (
        <div>
            <h1 className='text-center mt-2'>Latest Products</h1>
            {loading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>{error}</Message>
            ) : (
                <Container>
                    <Row>
                        {products.map((product) => (
                            <Col key={product._id} sm={12} md={5} lg={4} xl={3}>
                                <ProductScreen product={product} />
                            </Col>
                        ))}
                    </Row>
                </Container>
            )}
        </div>
    )
}

export default Home
