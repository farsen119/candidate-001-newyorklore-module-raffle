import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import StoriesCard from "../components/StoriesCard";
import { deletestories, getAllstories } from "../api/CRUD";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Brand constants
const CORAL = "#E91E63";

const Stories = () => {
    const [allStories, setAllStories] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    // Responsive grid: 1/row mobile, 2/row tablet, 3/row desktop
    const getGridClass = () => {
        return "grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
    };

    useEffect(() => {
        fetchAllStories();
    }, []);

    const fetchAllStories = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await getAllstories();
            setAllStories(response || []);
        } catch (err) {
            setError("⚠️ Unable to load stories.");
        } finally {
            setLoading(false);
        }
    };

    const deleteStory = async (id) => {
        try {
            await deletestories(id);
            toast.success("Story deleted", { position: "top-right" });
            const updatedStories = allStories.filter((story) => story.id !== id);
            setAllStories(updatedStories);
        } catch (err) {
            toast.error("Failed to delete story", { position: "top-right" });
        }
    };

    // Render six mock stories if API fails
    const mockStories = [
        {
            id: 1,
            title: "Underneath Grand Central",
            badge: "Stories",
            description: "Discover the secret tunnels snaking beneath the city’s busiest hub.",
            author: "Alex",
            date: "2025-07-21",
            media: {
                fileType: "image/png",
                url: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=500&q=80"
            }
        },
        {
            id: 2,
            title: "A Poem for Times Square",
            badge: "Poems",
            description: "Bright lights, deep nights—read a poem inspired by New York’s beating heart.",
            author: "Morgan",
            date: "2025-07-18",
            media: {
                fileType: "image/jpeg",
                url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80"
            }
        },
        {
            id: 3,
            title: "Street Art: The Bowery Wall",
            badge: "Article",
            description: "How a single wall became a canvas for global artists and a living gallery.",
            author: "Sam",
            date: "2025-07-15",
            media: {
                fileType: "image/jpeg",
                url: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=500&q=80"
            }
        },
        {
            id: 4,
            title: "Lost Jazz Clubs",
            badge: "Stories",
            description: "Echoes of legends past: the vanished clubs that shaped NYC’s sound.",
            author: "Jamie",
            date: "2025-07-12",
            media: {
                fileType: "image/jpeg",
                url: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=500&q=80"
            }
        },
        {
            id: 5,
            title: "Mosaic Subway",
            badge: "Article",
            description: "A look at the underground art installations that color the daily commute.",
            author: "Taylor",
            date: "2025-07-10",
            media: {
                fileType: "image/jpeg",
                url: "https://images.unsplash.com/photo-1465101178521-cce7a302f0ba?auto=format&fit=crop&w=500&q=80"
            }
        },
        {
            id: 6,
            title: "Brooklyn Bridge Sketch",
            badge: "Poems",
            description: "A sketch and short verse capture the bridge’s iconic silhouette.",
            author: "Jordan",
            date: "2025-07-09",
            media: {
                fileType: "image/jpeg",
                url: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=500&q=80"
            }
        }
    ];

    return (
        <>
            <Helmet>
                <title>New York Lore – Stories from the City That Never Sleeps</title>
                <meta name="description" content="Discover hidden tales, urban legends, and cultural snapshots of New York City." />
            </Helmet>

            <div className="min-h-screen bg-[#FAFAF4] text-[#424242]">
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <h1
                        className="mb-3"
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "2rem",
                            color: CORAL,
                            fontWeight: 700,
                        }}
                    >
                        City Stories
                    </h1>
                    {/* Brand Copy */}
                    <div className="mb-8 text-base" style={{ fontFamily: "'Lora', serif", color: "#424242" }}>
                        <p>
                            Step beyond the city’s surface—explore tales, poems, street art, and hidden histories shared by New Yorkers and visitors alike. Whether you’re seeking urban legends or everyday moments, this grid is your window into the city’s living lore.
                        </p>
                        <p className="mt-3">
                            Every story reveals a piece of New York’s vibrant tapestry. Dive in, read, and connect with the city’s creative pulse—one card at a time.
                        </p>
                    </div>

                    {/* Error State */}
                    {error && (
                        <div className="mt-8 text-center">
                            <div className="bg-[#E91E63] border border-[#E91E63] text-white px-4 py-3 rounded-lg max-w-md mx-auto font-semibold">
                                {error}
                            </div>
                            <div className={getGridClass() + " mt-8"}>
                                {mockStories.map((story) => (
                                    <StoriesCard
                                        key={story.id}
                                        stories={story}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Stories Grid */}
                    {!error && (
                        <div className={getGridClass()}>
                            {allStories.length > 0 ? (
                                allStories.map((story) => (
                                    <StoriesCard
                                        key={story.id}
                                        stories={story}
                                        onDelete={deleteStory}
                                    />
                                ))
                            ) : (
                                // Empty state if no stories at all
                                <div className="col-span-full text-center py-12 text-lg text-[#E91E63]">
                                    No stories found.
                                </div>
                            )}
                        </div>
                    )}
                </main>
            </div>
            <ToastContainer />
        </>
    );
};

export default Stories;