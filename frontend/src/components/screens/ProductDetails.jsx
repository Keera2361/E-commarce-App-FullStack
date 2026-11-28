import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Image, ListGroup, Button, Card, Form } from 'react-bootstrap';
import Loader from '../Loader.jsx';
import Message from '../Message.jsx';
import { listProductDetails } from '../../actions/productActions';
import { addToCart } from '../../actions/cartActions';

function ProductDetails() {
    const [qty, setQty] = useState(1)
    const { id } = useParams();
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const productDetails = useSelector((state) => state.productDetails)
    const { loading, error, product } = productDetails

    useEffect(() => {
        dispatch(listProductDetails(id))
    }, [dispatch, id])

    const addToCartHandler = () => {
        dispatch(addToCart(id, qty))
        navigate('/cart')
    }

    return (
        <>
            <div>
                <Link to="/" className='btn btn-dark my-3'>Go Back</Link>
                {loading ? (
                    <Loader />
                ) : error ? (
                    <Message variant='danger'>{error}</Message>
                ) : (
                    <Row>
                        <Col md={6}>
                            <Image src={product.image} alt={product.name} fluid />
                        </Col>
                        <Col md={3}>
                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <h3>{product.name}</h3>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <h6>Rating : {product.rating} | No. of Reviews {product.numReviews}</h6>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <p>Description : {product.description}</p>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <h4>Price : ₹{product.price}</h4>
                                </ListGroup.Item>
                            </ListGroup>
                        </Col>
                        <Col md={3}>
                            <Card className='p-2'>
                                <ListGroup variant='flush'>
                                    <ListGroup.Item>
                                        <Row>
                                            <Col>Price:</Col>
                                            <Col><strong>₹{product.price}</strong></Col>
                                        </Row>
                                    </ListGroup.Item>
                                    <ListGroup.Item>
                                        <Row>
                                            <Col>Status:</Col>
                                            <Col>{product.countInStock > 0 ? "In Stock" : "Out of Stock"}</Col>
                                        </Row>
                                    </ListGroup.Item>

                                    {product.countInStock > 0 && (
                                        <ListGroup.Item>
                                            <Row>
                                                <Col>Qty:</Col>
                                                <Col>
                                                    <Form.Control
                                                        as="select"
                                                        value={qty}
                                                        onChange={(e) => setQty(Number(e.target.value))}
                                                    >
                                                        {[...Array(product.countInStock).keys()].map((x) => (
                                                            <option key={x + 1} value={x + 1}>
                                                                {x + 1}
                                                            </option>
                                                        ))}
                                                    </Form.Control>
                                                </Col>
                                            </Row>
                                        </ListGroup.Item>
                                    )}

                                    <ListGroup.Item>
                                        <Row>
                                            <Col>
                                                <Button
                                                    className='btn-block btn-dark w-100'
                                                    disabled={product.countInStock === 0}
                                                    type="button"
                                                    onClick={addToCartHandler}
                                                >
                                                    Add To Cart
                                                </Button>
                                            </Col>
                                        </Row>
                                    </ListGroup.Item>
                                </ListGroup>
                            </Card>
                        </Col>
                    </Row>
                )}
            </div>
        </>
    )
}

export default ProductDetails
