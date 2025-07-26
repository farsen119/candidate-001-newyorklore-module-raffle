import React from "react";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { BiUser } from "react-icons/bi";
import { Link } from "react-router-dom";

// Brand constants
const CORAL = "#E91E63";
const CHARCOAL = "#424242";

const StoriesCard = ({ stories, onDelete }) => {
  const handleDelete = (e) => {
    e.preventDefault();
    onDelete(stories.id);
  };

  return (
    <article
      className="group relative overflow-hidden fade-slide"
      style={{
        fontFamily: "'Lora', serif",
        border: `1px solid ${CHARCOAL}`,
        borderRadius: 16,
        minHeight: 440,
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 4px 20px rgba(66,66,66,0.08)",
        background: "#fff",
        transition: "box-shadow 0.2s, transform 0.2s",
      }}
    >
      {/* Media Container */}
      <div
        className="relative h-56 bg-gray-100 overflow-hidden"
        style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
      >
        {stories.media && stories.media.fileType && (
          <>
            {stories.media.fileType.match("image.*") ? (
              <img
                src={stories.media.url}
                alt="Story media"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
              />
            ) : stories.media.fileType.match("video.*") ? (
              <video
                muted
                loop
                src={stories.media.url}
                autoPlay
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
              />
            ) : (
              <div className="text-gray-400 text-sm flex items-center justify-center h-full">
                Unsupported media type: {stories.media.fileType}
              </div>
            )}
          </>
        )}

        {/* Content Type Badge */}
        <div className="absolute top-3 left-3">
          <span
            className="px-2 py-1 text-xs font-medium rounded-full"
            style={{
              background:
                stories.badge === "Article"
                  ? "#1976D2"
                  : stories.badge === "Poems"
                  ? "#8E24AA"
                  : stories.badge === "Stories"
                  ? "#2E7D32"
                  : "#757575",
              color: "#fff",
              fontFamily: "'Lora', serif",
            }}
          >
            {stories.badge?.toUpperCase() || "UNKNOWN"}
          </span>
        </div>

        {/* Admin Actions - Top Right */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {onDelete && (
            <button
              className="p-2 rounded-full cursor-pointer"
              style={{
                background: CORAL,
                color: "#fff",
                transition: "background 0.2s",
                boxShadow: "0 2px 8px rgba(66,66,66,0.14)",
              }}
              onClick={handleDelete}
              title="Delete"
            >
              <RiDeleteBin6Line size={16} />
            </button>
          )}
          <Link
            to={`/editstories/${stories.id}`}
            className="p-2 rounded-full"
            style={{
              background: "#FFD600",
              color: "#fff",
              transition: "background 0.2s",
              boxShadow: "0 2px 8px rgba(66,66,66,0.14)",
            }}
            title="Edit"
          >
            <FaRegEdit size={16} />
          </Link>
        </div>

        {/* Read More Overlay */}
        <Link
          to={`/stories/${stories.id}`}
          tabIndex={-1}
          className="story-readmore-overlay group-hover:opacity-100"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            background: "rgba(233, 30, 99, 0.93)",
            color: "#fff",
            opacity: 0,
            fontFamily: "'Lora', serif",
            fontSize: "1.15rem",
            fontWeight: 600,
            transition: "opacity 0.3s, transform 0.3s",
            borderRadius: 16,
            paddingBottom: "2rem",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              opacity: 1,
              pointerEvents: "auto",
              transition: "opacity 0.3s",
            }}
          >
            Read More
          </span>
        </Link>
      </div>

      {/* Content Container */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        {/* Meta Information */}
        <div
          className="flex items-center justify-between mb-3 text-sm"
          style={{ color: "#757575" }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: CORAL }}>•</span>
            <span>
              {stories.date ||
                (stories.updatedAt
                  ? new Date(stories.updatedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "")}
            </span>
          </div>
        </div>

        {/* Title and Subtitle */}
        <div className="mb-3">
          <h3
            className="line-clamp-2 transition-colors"
            style={{
              color: CORAL,
              fontSize: 22,
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
            }}
          >
            {stories.title}
          </h3>
          {stories.subtitle && (
            <p
              className="text-sm font-medium"
              style={{ color: "#757575", fontFamily: "'Lora', serif" }}
            >
              {stories.subtitle}
            </p>
          )}
        </div>

        {/* Description */}
        <p
          className="text-sm leading-relaxed mb-4 line-clamp-3"
          style={{ color: "#424242", fontFamily: "'Lora', serif" }}
        >
          {stories.description ||
            (stories.body
              ? stories.body.substring(0, 150) + "..."
              : "")}
        </p>

        {/* Bottom Section */}
        <div
          className="flex items-center justify-between pt-4 border-t"
          style={{ borderColor: "#F1F1F1" }}
        >
          {/* Author */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium"
              style={{
                background: "#F1F1F1",
                color: CORAL,
                fontFamily: "'Lora', serif",
              }}
            >
              {(stories.author || stories.name || "A").charAt(0)}
            </div>
            <div className="flex items-center gap-1 text-sm" style={{ color: "#757575" }}>
              <BiUser style={{ color: CORAL }} />
              <span>{stories.author || stories.name || "Anonymous"}</span>
            </div>
          </div>

          {/* Read More Button (ghost style) */}
          <Link
            to={`/stories/${stories.id}`}
            className="btn-ghost"
            style={{
              border: `1px solid ${CORAL}`,
              color: CORAL,
              fontFamily: "'Lora', serif",
              fontWeight: 500,
              background: "transparent",
              borderRadius: 8,
              padding: "0.5em 1.25em",
              transition: "border-color 0.2s, color 0.2s",
            }}
          >
            Read More
          </Link>
        </div>
      </div>
    </article>
  );
};

export default StoriesCard;