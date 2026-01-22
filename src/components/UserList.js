import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, Container, Row, Col, Spinner } from "react-bootstrap";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur API:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center mt-5">
        <Spinner animation="border" />
        <span className="ms-2">Chargement des utilisateurs...</span>
      </div>
    );
  }

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Liste des utilisateurs</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {listOfUser.map((user) => (
          <Col key={user.id}>
            <Card className="shadow-sm h-100">
              <Card.Body>
                <Card.Title>{user.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {user.username}
                </Card.Subtitle>
                <Card.Text>
                  <strong>Email:</strong> {user.email} <br />
                  <strong>Téléphone:</strong> {user.phone} <br />
                  <strong>Site Web:</strong> {user.website}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default UserList;
