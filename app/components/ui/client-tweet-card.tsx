"use client"
import { useEffect, useState } from "react"
import { type TweetProps, useTweet } from "react-tweet"
import {
    MagicTweet,
    TweetNotFound,
    TweetSkeleton,
} from "./tweet-card"

const TweetContent = ({
    id,
    apiUrl,
    fallback,
    components,
    fetchOptions,
    onError,
    ...props
}: TweetProps & { className?: string }) => {
    // Only call useTweet if it's a function (it might not be during SSR)
    const isFunction = typeof useTweet === 'function'

    if (!isFunction) return fallback as React.ReactElement

    const { data, error, isLoading } = useTweet(id, apiUrl, fetchOptions)

    if (isLoading) return fallback as React.ReactElement

    if (error || !data) {
        const NotFound = components?.TweetNotFound || TweetNotFound
        return <NotFound error={onError ? onError(error) : error} />
    }

    return <MagicTweet tweet={data} {...props} />
}

export const ClientTweetCard = (props: TweetProps & { className?: string }) => {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return props.fallback || <TweetSkeleton />
    }

    return <TweetContent {...props} />
}
