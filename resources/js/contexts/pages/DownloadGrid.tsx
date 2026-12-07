import { faFilePdf, faDownload } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { DownloadFile } from '@/types';

export default function DownloadGrid({ downloads }: { downloads: DownloadFile[] }) {
    return (
        <section className="py-16">
            <div className="container">
                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                    {downloads.map((file) => (
                        <div key={file.id} className="group rounded-xl p-6 shadow-md transition hover:shadow-xl">
                            {/* Icon */}
                            <div className="mb-4">
                                <FontAwesomeIcon icon={faFilePdf} className="text-4xl text-red-500 transition group-hover:scale-110" />
                            </div>

                            {/* File Name */}
                            <h3 className="mb-2 text-lg font-semibold text-gray-800">{file.title}</h3>

                            {/* Download Button */}
                            <a
                                href={`/storage/${file.file}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                                aria-label="Download file"
                                className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
                            >
                                <FontAwesomeIcon icon={faDownload} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
