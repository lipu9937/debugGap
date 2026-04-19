import React from 'react';
import { useParams } from 'react-router-dom';

const AssignmentDetails = () => {
  const { id } = useParams();
  return <div>Assignment Details for ID: {id}</div>;
};

export default AssignmentDetails;