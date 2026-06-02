import { getMeta } from '@/utils/misc'
import type { MetaFunction } from 'react-router'
import { SecurityCodenity } from '../components/security-codenity'

export async function loader() {
    return {
        title: 'Security',
        description:
            'Codenity',
    }
}

export default function SecurityRoute() {
    return (
        <>
            <SecurityCodenity />
        </>
    )
}

export const meta: MetaFunction<typeof loader> = ({ data, matches, location }: any) => {
    return getMeta({
        title: data?.title,
        description: data?.description,
        matches,
        pathname: location.pathname,
    })
}
