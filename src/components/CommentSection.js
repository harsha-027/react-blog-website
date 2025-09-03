import React from 'react';
import '../styles.css';

function CommentSection({ comments, setComments }) {
  const [newComment, setNewComment] = React.useState(''); // State to track new comment input

  // Function to handle adding a new comment
  const addComment = () => {
    if (newComment.trim() !== '') {
      // Create a new comment object with a mock name and comment text
      const mockComment = {
        name: 'Manik',
        comment: newComment,
      };

      // Add the new comment to the comments array
      setComments([...comments, mockComment]);

      // Clear the input field
      setNewComment('');
    }
  };

  return (
    <div className="comment-section">
      <h3 className="comment-section-title">Comments</h3>
      <div className="comment-list">
        {/* Display existing comments */}
        {comments.map((comment, index) => (
          <div key={index} className="comment">
            <div className="comment-author">{comment.name}:</div>
            <div className="comment-text">{comment.comment}</div>
          </div>
        ))}
      </div>
      {/* Add a new comment */}
      <div className="comment-container">
        <textarea
          className="comment-textarea"
          placeholder="Add your comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button className="comment-button" onClick={addComment}>
          Add Comment
        </button>
      </div>
    </div>
  );
}

export default CommentSection;
