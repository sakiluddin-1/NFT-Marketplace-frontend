'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useWriteContract } from 'wagmi'
import { nftContract } from './constants'

export default function Home() {
  const { writeContract } = useWriteContract()

  function mint() {
    writeContract({
      ...nftContract,
      functionName: 'mintNFT',
      args: ['https://example.com/metadata.json'],
    })
  }

  return (
    <div>
      <h1>NFT Marketplace</h1>
      <ConnectButton />

      <button onClick={mint}>
        Mint NFT
      </button>
    </div>
  )
}