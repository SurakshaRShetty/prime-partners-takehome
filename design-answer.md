# Part C — RAG Design Answer

## 1. How would you chunk these documents for embedding, and why? What's different about handling tables vs. prose?

For normal text (contracts, reports), I'd split it into small chunks by
paragraph or a few sentences at a time, with a bit of overlap between
chunks. The overlap matters because if you cut text in the middle of an
important sentence, you can lose meaning — repeating a line or two at the
start of the next chunk avoids that.

Tables need a different approach. If you chunk a table the same way as
plain text (just cutting every N words), you risk separating a row from
its column headers, so the chunk ends up meaningless on its own — like
seeing "$5,000" with no idea which vendor or quarter it belongs to.
Instead, I'd keep each row whole and turn it into a small, self-contained
line like "Vendor: X, Quarter: Q2, Amount: $5,000," so it makes sense even
without the rest of the table around it. If there are a lot of rows, I'd
consider grouping related ones together (like all of one vendor's rows)
so a single chunk can answer a full question by itself. Scanned PDFs would
need OCR first, since there's no real text to chunk until then.

## 2. A user asks: "What did we spend with Vendor X in Q2?" — walk through what happens from question to answer in your design.

This question is asking for something exact — one vendor, one quarter —
so I wouldn't rely on plain semantic search alone. Semantic search is good
at finding things that are similar in topic, but it can't guarantee an
exact match, so it might pull in Vendor Y's numbers or Vendor X's data
from a different quarter.

So here's how I'd handle it:
1. When storing each invoice row, I'd attach exact tags to it (metadata),
   like vendor name and quarter, alongside the text and its embedding.
2. When the question comes in, I'd pull out "Vendor X" and "Q2" from it —
   either with simple text matching, or by asking the LLM to extract them.
3. I'd filter the data by those exact tags first, instead of just doing a
   similarity search — this narrows things down to only the real matches.
4. Those matching rows get passed to the LLM, which adds up the amounts and
   answers, ideally pointing to which invoices it used.

## 3. What's one failure mode of naive RAG you'd specifically worry about in a finance context, and how would you mitigate it?

If the system only does semantic search with no exact filtering, it can
retrieve data that just *sounds* related instead of actually being correct
— like the wrong vendor or the wrong quarter. The problem is the LLM won't
necessarily know that happened, so it'll still answer confidently, even if
the number it gives you is wrong. That's basically a hallucination risk,
and in finance that's a real problem — a wrong number stated confidently
could easily get used in a report or decision before anyone thinks to
double-check it.

To reduce this risk, I'd:
- Use exact filters (vendor, quarter, etc.) instead of relying only on
  similarity search, so the wrong data is less likely to get pulled in.
- Have the model show which invoice(s) it used to get the number, so
  someone can quickly verify it.
- Flag it when there's no exact match found, instead of just answering
  anyway with whatever's closest.