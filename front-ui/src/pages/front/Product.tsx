import { AddToCart, Loading, ProductSection } from "@/components";
import http from "@/http";
import {  dtFormNow, imgUrl } from "@/library/functions";
import type {  ProductData, ReviewFormData } from "@/library/interfaces";
import type { UserType } from "@/library/types";
// import {  reviewsFormData,  ProductData } from "@/library/interfaces";
// import  { UserType } from "@/library/types";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

export const Product: React.FC = () => {
  const user: UserType = useSelector((state: any) => state.user.value);

  const [Product, setProduct] = useState<ProductData | null>(null);
  const [similar, setSimilar] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [imgBig, setImgBig] = useState<string>("");
  const [reviewsData, setreviewsData] = useState<ReviewFormData>({
    comment: "",
    rating: 1,
  });
  const [avgRating, setAvgRating] =useState<number>(0)
  const [starRating, setStarRating] = useState<any>({1: 0, 2: 0, 3: 0, 4: 0, 5: 0})
  const [qty, setQty] = useState<number>(1)
  const params = useParams();

  useEffect(() => {
    setLoading(true);

    Promise.all([
      http.get(`/Products/${params.id}`),
      http.get(`/Products/${params.id}/similar`),
    ])
      .then(([{ data: rData }, { data: sData }]) => {
        setProduct(rData);
        setSimilar(sData);
        setImgBig(imgUrl(rData?.images[0] || ""));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [params.id]);

  useEffect(() => {
    if(Product?.reviews?.length || 0) {
      let sum: number = 0
      let stars: any ={1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
      
      for( let reviews of Product?.reviews!){
        sum += reviews.rating
        stars[`${reviews.rating}`] += 1
      }
       for(let n in stars) {
        stars[n] = stars[n] / Product!.reviews!.length * 100    
       }

      setAvgRating(sum / Product!.reviews!.length)
      setStarRating(stars)

    } else {
      setAvgRating(0)
      setStarRating({1: 0, 2: 0, 3: 0, 4: 0, 5: 0})
    }
  }, [Product?.reviews])

  const handleSubmit = (event: any) => {
    event.preventDefault();

    setLoading(true);

    http
      .post(`/Products/${params.id}/reviews`, reviewsData)
      .then(() => http.get(`/Products/${params.id}`))
      .then(({ data }) => {
        setProduct(data);
        setreviewsData({ comment: "", rating: 1 });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  return loading ? (
    <Loading />
  ) : (
    <>
      <div className="col-12">
        <main className="row">
          <div className="col-12 bg-white py-3 my-3">
            <div className="row">
              <div className="col-lg-5 col-md-12 mb-3">
                <div className="col-12 mb-3">
                  <div
                    className="img-large border"
                    style={{ backgroundImage: `url('${imgBig}')` }}
                  ></div>
                </div>
                <div className="col-12">
                  <div className="row">
                    {Product?.images.map((Image, i) => (
                      <div
                        className="col-sm-2 col-3"
                        key={i}
                        onMouseEnter={() => setImgBig(imgUrl(Image))}
                      >
                        <div
                          className="img-small border"
                          style={{ backgroundImage: `url('${imgUrl(Image)}')` }}
                        ></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-lg-5 col-md-9">
                <div className="col-12 product-name large">
                  {Product?.name}
                  <small>
                    By <Link to={`/${Product?.name}`}>{Product?.name}</Link>
                  </small>
                </div>
                <div className="col-12 px-0">
                  <hr />
                </div>
                <div className="col-12">{Product?.name}</div>
              </div>

              <div className="col-lg-2 col-md-3 text-center">
                <div className="col-12 sidebar h-100">
                  <div className="row">
                    <div className="col-12">
                      {(Product?.discountedPrice || 0) > 0 ? (
                        <>
                          <span className="detail-price">
                            Rs. {Product?.discountedPrice}
                          </span>
                          <span className="detail-price-old">
                            Rs. {Product?.price}
                          </span>
                        </>
                      ) : (
                        <span className="detail-price">Rs. {Product?.price}</span>
                      )}
                    </div>
                     <div className="col-xl-5 col-md-9 col-sm-3 col-5 mx-auto mt-3">
                      <div className="mb-3">
                        <label htmlFor="qty">Quantity</label>
                        <input
                          type="number"
                          id="qty"
                          min="1"
                          value={qty}
                          className="Form-control"
                          required onChange={({target}) => setQty(parseInt(target.value))}
                        />
                      </div>
                    </div> 
                    <div className="col-12 mt-3">
                      <AddToCart Product={Product!}/>
                    </div>
                    <div className="col-12 mt-3">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        type="button"
                      >
                        <i className="fas fa-heart me-2"></i>Add to wishlist
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 mb-3 py-3 bg-white text-justify">
            <div className="row">
              <div className="col-md-7">
                <div className="col-12">
                  <div className="row">
                    <div className="col-12 text-uppercase">
                      <h2>
                        <u>Details</u>
                      </h2>
                    </div>
                    <div className="col-12" id="details">
                      {Product?.description}
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-5">
                <div className="col-12 px-md-4 sidebar h-100">
                  <div className="row">
                    <div className="col-12 mt-md-0 mt-3 text-uppercase">
                      <h2>
                        <u>Ratings & reviewss</u>
                      </h2>
                    </div>
                    <div className="col-12">
                      <div className="row">
                        <div className="col-sm-4 text-center">
                          <div className="row">
                            <div className="col-12 average-rating">
                              {avgRating > 0 ? avgRating.toFixed(1): 0}</div>
                            <div className="col-12">of
                               {Product?.reviews?.length || 0} reviewss</div>
                          </div>
                        </div>
                        <div className="col">

                          <ul className="rating-list mt-3">
                           {[5,4,3,2,1].map((n: number)=>  <li key={n}>
                              <div className="progress">
                                <div
                                  className="progress-bar bg-dark"
                                  role="progressbar"
                                  style={{ width: `${starRating[n]}%` }}
                                  aria-valuenow={starRating[n]}
                                  aria-valuemin={0}
                                  aria-valuemax={100}
                                >
                                  {starRating[n].toFixed(1)}%
                                </div>
                              </div>
                              <div className="rating-progress-label">
                                {n}<i className="fas fa-star ms-1"></i>
                              </div>
                            </li>)}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12 px-md-3 px-0">
                      <hr />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12">
                      <h4>Add reviews</h4>
                    </div>
                    <div className="col-12">
                      {user ? (
                        <form onSubmit={handleSubmit}>
                          <div className="mb-3">
                            <textarea
                              className="form-control"
                              placeholder="Give your reviews"
                              value={reviewsData.comment}
                              onChange={({ target }) =>
                                setreviewsData({
                                  ...reviewsData,
                                  comment: target.value,
                                })
                              }
                            ></textarea>
                          </div>
                          <div className="mb-3">
                            <div className="d-flex ratings justify-content-end flex-row-reverse">
                              {[1, 2, 3, 4, 5].map((n => (
                                <React.Fragment key={n}>
                                  <input
                                    type="radio"
                                    value={n}
                                    name="rating"
                                    id={`rating-${n}`}
                                    checked={n == reviewsData.rating}
                                    onChange={() =>
                                      setreviewsData({
                                        ...reviewsData,
                                        rating: n
                                      })
                                    }
                                  />
                                  <label htmlFor={`rating-${n}`}></label>
                                </React.Fragment>
                              )))}
                            </div>
                          </div>
                          <div className="mb-3">
                            <button
                              type="submit"
                              className="btn btn-outline-dark"
                            >
                              Add reviews
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="col-12 text-justify p-3 mb-3 bg-gray">
                          Please <Link to="/login">login</Link> to leave your
                          reviews.
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12 px-md-3 px-0">
                      <hr />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12">
                      {(Product?.reviews?.length || 0) > 0 ? (
                        Product?.reviews?.map((reviews => (
                          <div
                            className="col-12 text-justify py-2 px-3 mb-3 bg-gray"
                            key={reviews._id}>
                            <div className="row">
                              <div className="col-12">
                                <strong className="me-2">
                                  {reviews.user?.name}
                                </strong>
                                <small>
                                  {[1, 2, 3, 4, 5].map(n => <i className={`fa-${n <= reviews.rating ?
                                    'solid' : 'regular'} fa-star`}></i>)}

                                </small>
                              </div>
                              <div className="col-12">{reviews.comment}</div>
                              <div className="col-12">
                                <small>
                                  <i className="fas fa-clock me-2"></i>{dtFormNow(reviews.createdAt)}
                                </small>
                              </div>
                            </div>
                          </div>
                        ))
                      ) ): (
                        <div
                          className="col-12
                        text-justify p-3 mb-3 bg-gray"
                        >
                          No reviews given yet.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {similar.length > 0 && (
            <ProductSection title="similar Products" products={similar} />
          )}
        </main>
      </div>
    </>
  );
};
