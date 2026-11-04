import EditBookForm from "../../../components/EditBookForm";

export default async function EditBookPage({ params }) {
  const { id } = await params;

  return <EditBookForm id={id} />;
}

