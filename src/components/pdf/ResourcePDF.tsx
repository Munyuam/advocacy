import {
  Document,
  Page,
  Text,
  StyleSheet,
} from "@react-pdf/renderer"

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontFamily: "Helvetica",
  },

  category: {
    fontSize: 10,
    marginBottom: 12,
    textTransform: "uppercase",
    color: "#666666",
  },

  title: {
    fontSize: 24,
    marginBottom: 16,
    fontWeight: "bold",
  },

  date: {
    fontSize: 10,
    color: "#666666",
    marginBottom: 25,
  },

  body: {
    fontSize: 12,
    lineHeight: 1.6,
    marginBottom: 12,
  },

  footer: {
    position: "absolute",
    bottom: 30,
    left: 50,
    right: 50,
    fontSize: 9,
    color: "#777777",
    textAlign: "center",
  },
})

interface ResourcePDFProps {
  resource: {
    title: string
    kind: string
    body: string
    published_at: string
  }
}

export default function ResourcePDF({
  resource,
}: ResourcePDFProps) {
  const paragraphs = resource.body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

  return (
    <Document>
      <Page size="A4" style={styles.page}>

        <Text style={styles.category}>
          {resource.kind.replace(/_/g, " ")}
        </Text>

        <Text style={styles.title}>
          {resource.title}
        </Text>

        <Text style={styles.date}>
          Published:{" "}
          {new Date(
            resource.published_at
          ).toLocaleDateString()}
        </Text>

        {paragraphs.map((paragraph, index) => (
          <Text
            key={index}
            style={styles.body}
          >
            {paragraph}
          </Text>
        ))}

        <Text style={styles.footer}>
          Resource document
        </Text>

      </Page>
    </Document>
  )
}