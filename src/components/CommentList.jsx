const comments = [
    { id: 1, name: "Somchai Jaiyen", date: "12 September 2024 at 18:30", text: "I loved this article! Super interesting." },
    { id: 2, name: "Janpen Jaidee", date: "12 September 2024 at 18:30", text: "Such a great read!" },
  ];
  
  function CommentList() {
    return (
      <ul className="mt-8 divide-y divide-[#dad6d1]">
        {comments.map((comment) => (
          <li key={comment.id} className="py-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-[#dad6d1] font-semibold">
                {comment.name[0]}
              </span>
              <div>
                <p className="font-semibold">{comment.name}</p>
                <p className="text-xs text-[#75716b]">{comment.date}</p>
              </div>
            </div>
            <p className="mt-4 text-[#75716b]">{comment.text}</p>
          </li>
        ))}
      </ul>
    );
  }
  
  export default CommentList;