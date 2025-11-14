import React, { useState } from 'react';

const ReadMoreLess = ({ text, maxLength, html }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleExpand = () => setIsExpanded(!isExpanded);

  const htmlObject = { __html: isExpanded ? text : `${text.slice(0, maxLength)}` };

  return (

    <p style={{ display: "flex", flexWrap: "wrap" }}>
      {html ?
        <div dangerouslySetInnerHTML={htmlObject}></div>
        : (isExpanded ? text : `${text.slice(0, maxLength)}`)}
      <span className='cursor-pointer hover:underline text-blue-500' onClick={toggleExpand}>
        {text.length > maxLength ? (isExpanded ? 'Read Less' : '...Read More') : ''}
      </span>
    </p>

  );
};

export default ReadMoreLess;