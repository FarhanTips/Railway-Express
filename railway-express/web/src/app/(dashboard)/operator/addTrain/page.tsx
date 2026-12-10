import { getSession } from "@/lib/core/server";
import AddTrainForm from "./_components/AddTrainForm";


const AddTrainPage = async () => {
    const session = await getSession();

    return (
        <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
            <div className="mb-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-blue-700 uppercase ring-1 ring-blue-100">
                    <span className="size-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                    Operator
                </span>

                <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Add a new train
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Fill in the train details below. The train will be added under your operator account.
                </p>
            </div>

            <AddTrainForm operatorId={session?.user.id ?? ""} />
        </div>
    );
};

export default AddTrainPage;
