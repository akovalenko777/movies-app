import { useState } from "react";
import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { toast } from "react-toastify";

export default function SearchForm(props){
  const [search, setSearch] = useState('')
  const [type, setType] = useState('movie')

  const submitHandler = (e) => {
    e.preventDefault()
    const searchString = search.trim().toLowerCase()
    if (searchString === '') return toast.warning('Enter movie name, please')
    props.onSearch({search: searchString, type})
  }

  return (
    <Card>
      <Card.Body>
        <form onSubmit={submitHandler}>
          <Row>
            <Col>
              <Form.Control type="search" value={search} placeholder="Enter movie name" onChange={(e)=>setSearch(e.target.value)} />
            </Col>
            <Col>
              <Form.Select value={type} onChange={(e)=>setType(e.target.value)}>
                <option value="movie">Movies</option>
                <option value="tv">TV shows</option>
                <option value="person">Persons</option>
              </Form.Select>
            </Col>
            <Col>
              <Button type="submit">Search</Button>
            </Col>
          </Row>
        </form>
      </Card.Body>
    </Card>
  )
}